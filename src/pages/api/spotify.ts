import type { NextApiRequest, NextApiResponse } from "next";
import type { ApiRespond } from "utils/types";

// Reads what is playing straight from the Spotify Web API, for when Discord (and so Lanyard) has no Spotify data.
// The credentials live only in server environment variables (Netlify site settings or .env.local);
// the response carries nothing but the public track details Lanyard would show anyway.

export type SpotifyNowPlaying = {
    listening: boolean;
    spotify: ApiRespond["spotify"] | null;
};

type TokenCache = { value: string; expires: number };
let token: TokenCache | null = null;

const CACHE_HEADER = "public, max-age=0, s-maxage=4, stale-while-revalidate=6";

/** Reads a variable, dropping whitespace and wrapping quotes that are easy to paste into a dashboard by mistake. */
function readEnv(name: string): string | undefined {
    const value = process.env[name]?.trim().replace(/^(['"])(.*)\1$/, "$2").trim();
    return value || undefined;
}

async function getAccessToken(): Promise<string | null> {
    const clientId = readEnv("SPOTIFY_CLIENT_ID");
    const clientSecret = readEnv("SPOTIFY_CLIENT_SECRET");
    const refreshToken = readEnv("SPOTIFY_REFRESH_TOKEN");
    if (!clientId || !clientSecret || !refreshToken) return null;
    if (token && token.expires > Date.now()) return token.value;

    const response = await fetch("https://accounts.spotify.com/api/token", {
        method: "POST",
        headers: {
            Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString("base64")}`,
            "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: refreshToken }),
    });
    if (!response.ok) {
        token = null;
        // Spotify's error code (invalid_grant, invalid_client...) and the value lengths say what is wrong
        // without putting any secret in the logs.
        const detail = await response.json().catch(() => null) as { error?: string; error_description?: string } | null;
        throw new Error(`Spotify token request failed with status ${response.status}: ` +
            `${detail?.error ?? "unknown"}${detail?.error_description ? ` (${detail.error_description})` : ""}; ` +
            `lengths id=${clientId.length} secret=${clientSecret.length} refresh=${refreshToken.length}`);
    }

    const body = await response.json() as { access_token: string; expires_in: number };
    // Renew a minute early so a request never goes out with a token about to expire.
    token = { value: body.access_token, expires: Date.now() + (body.expires_in - 60) * 1000 };
    return token.value;
}

type SpotifyItem = {
    id: string | null;
    name: string;
    duration_ms: number;
    artists: { name: string }[];
    album: { name: string; images: { url: string; width: number | null }[] };
};

type CurrentlyPlaying = {
    is_playing: boolean;
    progress_ms: number | null;
    currently_playing_type: string;
    item: SpotifyItem | null;
};

function toLanyardShape(playing: CurrentlyPlaying, fetchedAt: number): ApiRespond["spotify"] | null {
    const { item } = playing;
    if (!playing.is_playing || playing.currently_playing_type !== "track" || !item?.id) return null;

    // Absolute times, like Lanyard's, so a response served from the CDN cache stays in sync.
    const start = fetchedAt - (playing.progress_ms ?? 0);
    const image = [...item.album.images].sort((a, b) => (b.width ?? 0) - (a.width ?? 0))[0];
    return {
        track_id: item.id,
        timestamps: { start, end: start + item.duration_ms },
        song: item.name,
        // Lanyard joins several artists with "; ", so the lyrics lookup sees the same format.
        artist: item.artists.map(artist => artist.name).join("; "),
        album: item.album.name,
        album_art_url: image?.url ?? "",
    };
}

export default async function handler(req: NextApiRequest, res: NextApiResponse<SpotifyNowPlaying | { error: string }>) {
    if (req.method !== "GET") {
        res.setHeader("Allow", "GET");
        return res.status(405).json({ error: "Method not allowed" });
    }

    try {
        const accessToken = await getAccessToken();
        if (!accessToken) {
            return res.status(503).json({ error: "Spotify is not configured" });
        }

        const fetchedAt = Date.now();
        const response = await fetch("https://api.spotify.com/v1/me/player/currently-playing", {
            headers: { Authorization: `Bearer ${accessToken}` },
        });

        if (response.status === 401) token = null;
        if (response.status === 204) {
            res.setHeader("Cache-Control", CACHE_HEADER);
            return res.status(200).json({ listening: false, spotify: null });
        }
        if (!response.ok) {
            console.error(`Spotify currently-playing request failed with status ${response.status}`);
            return res.status(502).json({ error: "Spotify request failed" });
        }

        const spotify = toLanyardShape(await response.json() as CurrentlyPlaying, fetchedAt);
        res.setHeader("Cache-Control", CACHE_HEADER);
        return res.status(200).json({ listening: Boolean(spotify), spotify });
    } catch (error) {
        console.error(error instanceof Error ? error.message : "Spotify request failed");
        return res.status(502).json({ error: "Spotify request failed" });
    }
}

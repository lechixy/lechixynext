import { useEffect, useState } from "react";
import type { ApiRespond } from "./types";
import type { SpotifyNowPlaying } from "pages/api/spotify";

const POLL_MS = 5000;

/**
 * Polls /api/spotify while `enabled` is true, for when Lanyard has no Spotify data
 * (Discord closed or not showing it). Stops for good if the server has no Spotify credentials.
 */
export function useSpotifyFallback(enabled: boolean): ApiRespond["spotify"] | null {
    const [spotify, setSpotify] = useState<ApiRespond["spotify"] | null>(null);

    useEffect(() => {
        if (!enabled) {
            setSpotify(null);
            return;
        }

        let active = true;
        let timer: ReturnType<typeof setTimeout> | undefined;
        let controller: AbortController | undefined;

        const poll = async () => {
            if (document.visibilityState === "hidden") {
                timer = setTimeout(poll, POLL_MS);
                return;
            }

            controller = new AbortController();
            try {
                const response = await fetch("/api/spotify", { signal: controller.signal });
                if (response.status === 503 || response.status === 404) return; // Not configured: stop polling.
                if (response.ok) {
                    const body = await response.json() as SpotifyNowPlaying;
                    if (!active) return;
                    setSpotify(current => body.spotify && current?.track_id === body.spotify.track_id
                        && Math.abs(current.timestamps.start - body.spotify.timestamps.start) < 1500
                        ? current // Same track and position: keep the object so nothing re-renders.
                        : body.spotify);
                }
            } catch (error) {
                if (!active) return;
                console.error(error);
            }
            if (active) timer = setTimeout(poll, POLL_MS);
        };

        poll();
        return () => {
            active = false;
            clearTimeout(timer);
            controller?.abort();
        };
    }, [enabled]);

    return spotify;
}

/** Fills Lanyard data with the Spotify Web API result when Discord has no Spotify activity. */
export function withSpotifyFallback(data: ApiRespond | null, spotify: ApiRespond["spotify"] | null): ApiRespond | null {
    if (!data || data.listening_to_spotify || !spotify) return data;
    return { ...data, listening_to_spotify: true, spotify };
}

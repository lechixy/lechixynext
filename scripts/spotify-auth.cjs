// One-time helper that prints a Spotify refresh token for /api/spotify.
//
// 1. Create an app at https://developer.spotify.com/dashboard and add this redirect URI:
//      http://127.0.0.1:8888/callback
// 2. Put SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET in .env.local (git ignores it).
// 3. Run: node scripts/spotify-auth.cjs  and open the printed link.
// 4. Copy the printed refresh token into .env.local and into the Netlify environment variables.
//
// The token is only printed to this terminal: it is never written to a file, so it cannot end up in Git.

const http = require("node:http");
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const PORT = 8888;
const REDIRECT_URI = `http://127.0.0.1:${PORT}/callback`;
const SCOPES = "user-read-currently-playing user-read-playback-state";

function readEnvLocal() {
    const file = path.join(__dirname, "..", ".env.local");
    if (!fs.existsSync(file)) return {};
    return Object.fromEntries(fs.readFileSync(file, "utf8").split(/\r?\n/)
        .map(line => line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/))
        .filter(Boolean)
        .map(([, key, value]) => [key, value.replace(/^(['"])(.*)\1$/, "$2")]));
}

const env = { ...readEnvLocal(), ...process.env };
const clientId = env.SPOTIFY_CLIENT_ID;
const clientSecret = env.SPOTIFY_CLIENT_SECRET;
if (!clientId || !clientSecret) {
    console.error("Set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET in .env.local first.");
    process.exit(1);
}

const state = crypto.randomBytes(16).toString("hex");
const authorizeUrl = `https://accounts.spotify.com/authorize?${new URLSearchParams({
    response_type: "code",
    client_id: clientId,
    scope: SCOPES,
    redirect_uri: REDIRECT_URI,
    state,
})}`;

const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, REDIRECT_URI);
    if (url.pathname !== "/callback") {
        res.writeHead(404).end();
        return;
    }

    const finish = (status, message) => {
        res.writeHead(status, { "Content-Type": "text/plain; charset=utf-8" }).end(message);
        server.close();
    };

    if (url.searchParams.get("state") !== state) return finish(400, "State mismatch, run the script again.");
    const code = url.searchParams.get("code");
    if (!code) return finish(400, `Authorization failed: ${url.searchParams.get("error") ?? "no code"}`);

    const response = await fetch("https://accounts.spotify.com/api/token", {
        method: "POST",
        headers: {
            Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString("base64")}`,
            "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({ grant_type: "authorization_code", code, redirect_uri: REDIRECT_URI }),
    });
    const body = await response.json();
    if (!response.ok || !body.refresh_token) {
        console.error(`Token exchange failed (${response.status}): ${body.error_description ?? body.error ?? "unknown error"}`);
        return finish(500, "Token exchange failed, see the terminal.");
    }

    console.log("\nAdd this line to .env.local and the same variable to Netlify (Site configuration > Environment variables):\n");
    console.log(`SPOTIFY_REFRESH_TOKEN=${body.refresh_token}\n`);
    console.log("Keep it secret: do not commit it or paste it anywhere public.");
    finish(200, "Done. The refresh token is in your terminal; you can close this tab.");
});

server.listen(PORT, "127.0.0.1", () => {
    console.log("Open this link, sign in to Spotify and accept:\n");
    console.log(authorizeUrl);
});

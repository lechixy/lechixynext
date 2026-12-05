<p align="center">
  <img width="65%" alt="lechixynext banner" src=".github/assets/banner.webp">
</p>

<p align="center">
  personal website repository 🩵 <br>
  ✨ if you want to see live: https://lechixy.netlify.app ✨
</p>

<p align="center">
  <a href="https://app.netlify.com/projects/lechixy/deploys">
  <img src="https://api.netlify.com/api/v1/badges/d602679a-9367-4ba6-a542-98359b755064/deploy-status" alt="Netlify Deploy">
  </a>
</p>



## some url's in the site...
- [Universe](https://lechixy.netlify.app/universe)
- [The Last Dance](https://lechixy.netlify.app/thelastdance)
- [Flower](https://lechixy.netlify.app/flower)
- [Want to see cool edits?](https://lechixy.netlify.app/gallery)
- [Will you be my valentine?](https://lechixy.netlify.app/valentine)
- [Just a basic calendar](https://lechixy.netlify.app/calendar)


## Made with...
- using react and next.js
- using lanyard for discord stuff: https://github.com/Phineas/lanyard (thank you)
- using the spotify web api when discord has no spotify activity (see below)

## spotify without discord
when discord is closed, the site reads what's playing from the spotify web api through `/api/spotify`. it's optional: without the variables below the site just uses lanyard.

1. create an app at https://developer.spotify.com/dashboard with the redirect uri `http://127.0.0.1:8888/callback`
2. copy `.env.example` to `.env.local` and fill `SPOTIFY_CLIENT_ID` and `SPOTIFY_CLIENT_SECRET`
3. run `node scripts/spotify-auth.cjs`, open the link and put the printed `SPOTIFY_REFRESH_TOKEN` into `.env.local`
4. add the same three variables to netlify (site configuration > environment variables)

`.env.local` is git-ignored; the secrets stay on the server and are never sent to the browser.
- using for language colors: https://github.com/doda-zz/github-language-colors (thank you)
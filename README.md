# El Agzakhana (الأجزخانة)

A 3D pharmacy game for practising prescription reading and dispensing, set in an Egyptian community pharmacy. English and Arabic, for phones and computers. For training only.

Developed by [drkhedr.com](https://drkhedr.com).

## Notices

**For learning purposes only.** This is not medical advice, a drug reference or a dispensing tool. Never use it to treat, advise or dispense to a real person.

**Medicine names belong to their companies.** All medicine names and trademarks belong to the companies that own them and are used only to identify the products for learning. The game is independent and is not affiliated with, sponsored by or endorsed by any of these companies.

## What is here

| Folder | What it holds |
| --- | --- |
| `public/` | The website. Cloudflare publishes this folder as it is. |
| `public/index.html`, `public/ar/` | Landing page in English and in Arabic |
| `public/play/` | The game (`data.js` holds the medicines, cases and all text; `checks.js` the Expert patient check and the contraindication cases with their sources) |
| `public/site/` | Styles, fonts and pictures of the landing page |
| `public/inbox/` | Private page where the developer reads players’ messages |
| `worker/` | The small server part: stores feature requests, bug reports and the leaderboard |
| `brand/` | Brand guide, logos, app icons and social pictures. Not published with the site. |

There is no build step.

## Publish on Cloudflare

The site runs on Cloudflare Workers. `wrangler.jsonc` tells Cloudflare to publish `public/`, to send `/api/*` to `worker/`, and to create the storage for messages and the leaderboard. Nothing has to be set up in the dashboard.

1. In the Cloudflare dashboard, open **Workers & Pages**, choose **Create application** and import this GitHub repository.
2. Keep the settings Cloudflare suggests: build command empty, deploy command `npx wrangler deploy`, root directory `/`.
3. Deploy. Every later push to `main` updates the site.

If the project in Cloudflare is not called `el-agzakhana`, change `name` in `wrangler.jsonc` to match it.

Live at <https://game.drkhedr.com/>. The first address, <https://el-agzakhana.drkhedr.workers.dev/>, still works and shows the same site and leaderboard. If the site moves, change the address in `public/index.html`, `public/ar/index.html`, `public/play/index.html`, `public/play/data.js` (`site`) and `public/play/board.js` (`SITE`), so link previews and the game's links keep working.

## Change log

The "What's new" section is written by hand in `public/index.html` and `public/ar/index.html`, newest first. Add a feature to both when players can use it.

## Feature requests and bug reports

The form on the landing page sends to `/api/feedback` (`worker/feedback.js`). It stores the text, the language and the time, plus the browser type for bug reports. It does not store network addresses. Limits: 1,000 characters, 5 messages an hour from one address, 300 a day.

The developer reads messages and manages leaderboard names at `/inbox/#key=…`. Only the SHA-256 of the key is in this repository. To change the key, for example if the link leaks, make a new long random one and replace `INBOX_KEY_SHA256` in `worker/request.js`:

```
key=$(openssl rand -hex 32); echo "$key"; printf %s "$key" | sha256sum
```

## Look at it on a computer

```
npx wrangler dev
```

Then open the address it prints. This runs the form and the leaderboard too, with their own local storage. Opening `public/` with any static file server also works, without them.

## Leaderboard

- The browser sends what was sold, not a total. The server works the total out from `public/play/data.js` and counts only the right medicine in the right quantity. It also checks that the shift took a believable time. Someone determined could still send a made-up but possible shift.
- It keeps each player's best shift for each level, up to 200 players a level: the name, the total, the time and a random number that marks the player's browser. Nothing is sent until the player presses the post button, apart from a request for a start time when a shift begins.
- **To remove a name**, open the private page (`/inbox/#key=…`, the same link as the messages) and choose **Leaderboard names**. You can delete a name, delete and block it, or block a word. It works at once.
- `public/play/names.js` cleans names and refuses offensive words in English, Arabic and Arabic written in Latin letters. The server applies it to everything it receives. No filter catches everything, so look at the list now and then.
- When you change prices or cases, scores already posted stay as they are.
- If the leaderboard is down or over the free plan's daily limit, the game and the website keep working.

## Credits

People, models, textures and code from others: `public/play/lib/CREDITS.txt`. Fonts: Rakkas and Alexandria, SIL Open Font License 1.1.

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
| `public/play/` | The game (`data.js` holds the medicines, cases and all text) |
| `public/site/` | Styles, fonts and pictures of the landing page |
| `brand/` | Brand guide, logos, app icons and social pictures. Not published with the site. |

There is no build step.

## Publish on Cloudflare

The site runs on Cloudflare Workers as static files. `wrangler.jsonc` tells Cloudflare to publish `public/`.

1. In the Cloudflare dashboard, open **Workers & Pages**, choose **Create application** and import this GitHub repository.
2. Keep the settings Cloudflare suggests: build command empty, deploy command `npx wrangler deploy`, root directory `/`.
3. Deploy. Every later push to `main` updates the site.

If the project in Cloudflare is not called `el-agzakhana`, change `name` in `wrangler.jsonc` to match it.

When the site has its final address, change `og:image` and the two `alternate` links in `public/index.html` and `public/ar/index.html` to full `https://` addresses, so link previews work in every app.

## Look at it on a computer

```
cd public
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Credits

People, models, textures and code from others: `public/play/lib/CREDITS.txt`. Fonts: Rakkas and Alexandria, SIL Open Font License 1.1.

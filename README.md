# El Agzakhana (الأجزخانة)

A 3D pharmacy game for practising prescription reading and dispensing, set in an Egyptian community pharmacy. English and Arabic, for phones and computers. For training only.

Developed by [drkhedr.com](https://drkhedr.com).

## Notices

**For learning purposes only.** This is not medical advice, a drug reference or a dispensing tool. Never use it to treat, advise or dispense to a real person.

**Medicine names belong to their companies.** All medicine names and trademarks belong to the companies that own them and are used only to identify the products for learning. The game is independent and is not affiliated with, sponsored by or endorsed by any of these companies.

## What is here

| Folder | What it holds |
| --- | --- |
| `public/` | The website. Cloudflare Pages publishes this folder as it is. |
| `public/index.html`, `public/ar/` | Landing page in English and in Arabic |
| `public/play/` | The game (`data.js` holds the medicines, cases and all text) |
| `public/site/` | Styles, fonts and pictures of the landing page |
| `brand/` | Brand guide, logos, app icons and social pictures. Not published with the site. |

There is no build step.

## Publish on Cloudflare Pages

1. In the Cloudflare dashboard, open **Workers & Pages**, create a **Pages** project and connect this GitHub repository.
2. Production branch: `main`. Framework preset: **None**. Build command: leave empty. Build output directory: `public`.
3. Save and deploy. Every later push to `main` updates the site.

When the site has its final address, change `og:image` and the two `alternate` links in `public/index.html` and `public/ar/index.html` to full `https://` addresses, so link previews work in every app.

## Look at it on a computer

```
cd public
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Credits

People, models, textures and code from others: `public/play/lib/CREDITS.txt`. Fonts: Rakkas and Alexandria, SIL Open Font License 1.1.

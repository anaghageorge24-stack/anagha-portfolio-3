# Anagha: The Series (portfolio)

A streaming-inspired, single-page portfolio for a Master of Pharmaceutical Science graduate seeking QC Analyst, Laboratory Analyst or Quality Assurance roles. Projects are "Originals", experience is "Seasons", skills are "Genres". Not affiliated with any streaming service.

## Technology stack

- Next.js 14 (App Router)
- React 18
- Tailwind CSS 3
- Google Fonts (Bebas Neue, Instrument Sans) via `next/font`

No API keys or environment variables are needed.

## Run locally

Requires Node.js 18.17 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. The first run downloads the fonts, so it needs an internet connection.

To check a production build: `npm run build && npm start`.

## Customize the content

- **All text** is in `data/content.js`: profile, hero numbers, about, thesis project, coursework, experience, skills, education.
- **Animated character**: images are in `public/avatar/` (`figure.png`, `blink.png`, `mouth1.png`, `mouth2.png`). Greeting words are at the top of `components/TalkingAvatar.jsx`.
- **Photo**: replace `public/anagha.jpg` (portrait, about 800 x 1200 px works well).
- **CV file**: replace `public/Anagha_George_CV.pdf` with a new PDF of the same name.
- **Colours**: edit the CSS variables at the top of `app/globals.css`.
- **Section order**: edit `app/page.jsx`.
- **Privacy**: `data/content.js` includes the phone number from the CV. Delete the `phone` line and the Phone row in `components/Contact.jsx` to remove it.

## Structure

```
app/          layout, page, global styles
components/   Navbar, Hero, TalkingAvatar, Details, Projects, Seasons, Skills, Contact
data/         content.js (all editable content)
public/       CV PDF and photo
```

## Deploy

Push to GitHub and import the repo into Vercel or Netlify. No configuration is needed.

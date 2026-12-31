# Portfolio — React + Vite + Tailwind + Framer Motion

Dark / tech theme, glow effects aur ek interactive terminal wala portfolio.

## Local pe chalana

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build (dist/ folder)
```

## Content update karna

Saara content ek hi file mein hai: **`src/data/portfolio.ts`**

| Kya badalna hai | Kahan |
| --- | --- |
| Naam, title, tagline, email, location | `profile` |
| GitHub / LinkedIn / X links | `socials` (khali chhorein to icon chhup jata hai) |
| Hero ke numbers (3+ years waghaira) | `stats` |
| Skills | `skillGroups` |
| Projects | `projects`: har project ka `liveUrl`, `githubUrl`, `image` bharein aur `sample: true` hata dein |
| Experience | `experience` |

- **Project screenshot:** image ko `public/projects/` mein rakhein (jaise `public/projects/shop.png`) aur `image: '/projects/shop.png'` likhein. Behtar size: 1600×1000.
- **Resume:** `public/resume.pdf` rakhein aur `resumeUrl: '/resume.pdf'` likhein.
- **Browser tab ka title aur share preview:** `index.html` mein "Your Name" badlein, aur 1200×630 ki image `public/og.png` mein rakhein.

## Netlify pe deploy

1. Code ko GitHub repo mein push karein.
2. [app.netlify.com](https://app.netlify.com) → **Add new site → Import an existing project** → GitHub repo chunein.
3. Build settings `netlify.toml` se khud aa jati hain (`npm run build`, folder `dist`). **Deploy** dabayein.
4. **Domain:** Site settings → Domain management → Add a domain. Ya Netlify se hi domain khareed lein (DNS aur HTTPS khud set ho jate hain).
5. **Contact form:** pehli deploy ke baad Netlify dashboard → **Forms** mein "contact" form nazar aayega. Wahan Form notifications se email alert on kar lein.

Is ke baad har `git push` pe site khud update ho jayegi.

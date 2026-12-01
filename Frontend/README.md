# Silver Portfolio
React + Vite portfolio with reusable components, CSS variables and persistent light/dark mode. Default theme: dark. Desktop layout scales to the viewport (including 1980 × 1080), not a fixed-size canvas.

## Run locally
Requires Node.js 20+ (22 recommended).

```bash
npm install
npm run dev
```
Open the local URL printed by Vite. To build: `npm run build`. To preview the build: `npm run preview`.

## Customize
Edit `src/data/portfolio.js` for your name, email, social URLs, skills and project data. Empty contact links are intentionally hidden. The analytics project and both project thumbnails are illustrative mockups, not real screenshots. Replace a project's `image` with `/images/your-file.png` after placing the file in `public/images/`. Remove the sample project if not needed. Update the document title in `index.html`.

Theme logic is in `src/context/ThemeContext.jsx`; all shared colors and responsive styles are in `src/styles.css`. `App.jsx` only composes the sections; `ProjectCard.jsx` and `SectionHeading.jsx` are reusable.

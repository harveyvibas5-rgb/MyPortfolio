# Harvey's portfolio — Tailwind CSS v4

Copy the contents of this Frontend folder into your existing MyPortfolio/Frontend folder. Back up your project first. Keep your existing .env; this archive does not contain it. If you already have custom package dependencies or Vite settings, merge those rather than overwriting them. Remove old src/styles.css after copying; main.jsx now imports index.css only.

Run npm install, then npm run dev. Run npm run build to verify before deployment. Node 20+ recommended.

Set VITE_R2_PUBLIC_URL in Frontend/.env to your actual public bucket URL (no secret keys). Expected object keys: Cropee/HomePage.png, Cropee/SellerDashboard.png, Cropee/AdminDashboard.png. Without the URL the Cropee mockup is shown. The gallery uses the original screenshot colors. Update profile/social details in src/data/portfolio.js; Analytics Dashboard is a sample concept.

Vercel: use Vite preset, root Frontend, build npm run build, output dist. Set VITE_R2_PUBLIC_URL before building. r2.dev is a rate-limited development endpoint; a custom R2 domain is recommended for production.

All styling uses Tailwind utilities; index.css contains only Tailwind import and the dark-mode variant. App renders pages/MainPage.jsx. Theme is persisted in localStorage.

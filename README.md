# patelmanav.info — Manav Patel's portfolio

Vite + React + Tailwind v4. Moved off IONOS AI App & Site Builder (Dec 2026).

## Edit
- Page content: `src/App.jsx`
- Styles: `src/site.css`
- Privacy policy (Jarvis): `src/pages/Privacy.jsx` — must stay at patelmanav.info/privacy
- Images: `public/static/` (use as `/static/file.jpg`)
- Approved reviews: `APPROVED_REVIEWS` list near the top of the Reviews section in `src/App.jsx`.
  Visitors' reviews arrive by email to manavpatel2800@gmail.com; paste the ones you approve into that list.

## Run on your PC
    npm install
    npm run dev      # live preview at http://localhost:5173
    npm run build    # production files in dist/

## Publish
Pushing to the `main` branch on GitHub publishes automatically (GitHub Actions → GitHub Pages).
`public/CNAME` keeps the custom domain patelmanav.info.
To host on IONOS Web Hosting Plus instead: run `npm run build` and upload the contents of `dist/` by SFTP.

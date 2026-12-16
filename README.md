# Suthakaran Shanoorzan — Portfolio

A responsive, dark-themed React portfolio built with Vite, Framer Motion and Lucide React.

## Run locally

1. Install Node.js (LTS).
2. Extract this project folder.
3. Open a terminal in the project folder.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Personalise before publishing

- Add your CV PDF in `public/` and add a download link in the hero or contact area.
- Add live demo links and individual repository links to projects where available.
- Confirm the project feature descriptions (especially Spring Security/JWT, dashboard and pagination) match the final implemented version.
- Update the GPA or education details if your official records change.

## Deploy

Push this folder to a GitHub repository and import that repository into Vercel. Vercel detects Vite automatically; use `npm run build` as the build command and `dist` as the output directory.

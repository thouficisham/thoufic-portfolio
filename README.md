# Mohammed Thoufic Isham A S | Portfolio

Personal portfolio for Mohammed Thoufic Isham A S, a Full Stack Developer from Chennai specialising in React, TypeScript, and .NET Core. Built with React, Vite, Tailwind CSS, and React Three Fiber featuring an interactive 3D floating cube grid background and System/Light/Dark theme support.

**Live Site:** [https://thouficisham.github.io/thoufic-portfolio/](https://thouficisham.github.io/thoufic-portfolio/)

## Local Development

Install dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## GitHub Pages Deployment

<!-- Repository setup (do once):
- In GitHub -> Settings -> Pages -> Build and deployment -> Source: choose "GitHub Actions".
- Push to main. The site goes live at https://<username>.github.io/thoufic-portfolio/.
-->

1. In GitHub, open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
2. Push to the `main` branch (or trigger the **Deploy to GitHub Pages** workflow manually via `workflow_dispatch`).
3. The site will be deployed to `https://<username>.github.io/thoufic-portfolio/`.

> **Note:** `vite.config.js` sets `base: '/thoufic-portfolio/'` for the project repository path. If the repository is later renamed to `<username>.github.io` (the user site), change `base` in `vite.config.js` to `'/'`.

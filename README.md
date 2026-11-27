# Zied Turki portfolio

This portfolio uses React, Vite, and Tailwind CSS. Its visual design stays close to the original single-file prototype: warm off-white background, serif typography, spacious gallery, and dark sliding Info panel.

## Run locally

Install Node.js, then run:

```sh
npm install
npm run dev
```

Create a production build with `npm run build`. The built site is written to `dist/`.

## Add portfolio media

Place files under `public/images/` or `public/videos/`, then update the matching paths and captions in `src/content.js`. The starting folders are:

```text
public/
  images/
    about/
    practice/
    university/
  videos/
```

Gallery image paths in `src/content.js` start with `images/`. For a video file, set its `src` to `videos/your-file.mp4`; for YouTube or Vimeo, set `embed` to the provider's embed URL.

For each image, use an ID such as `I1` and tell me its aspect ratio (for example, `I1 — 16:9`). Keep the original for the click-to-view image; the gallery uses a smaller `-thumb` copy. Set that image's `ratio` in `src/content.js` so its full shape is preserved, and the numbered IDs determine its gallery order.

## GitHub Pages

Push this repository to the `main` branch and choose **GitHub Actions** under **Settings → Pages → Build and deployment**. The workflow at `.github/workflows/deploy.yml` builds and deploys the site automatically. Vite uses a relative base path so it works at either a project URL (`username.github.io/repository/`) or a user site URL.

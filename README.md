# Mark Ian Daguiso · Digital portfolio

A single-page software engineering portfolio for Euthenics 2 and entry-level job applications. The site uses semantic HTML, CSS, and small JavaScript enhancements. Node.js builds the static artifact. The published site requires no server-side application or dependencies.

## Getting started

Use Node.js 22 or newer, npm, and Python 3 for the local preview.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:4173/. After changes, rerun `npm run build` to refresh the files served by the preview. Stop the preview with Ctrl+C.

```sh
npm run lint
npm test
npm run build
```

## Updating the portfolio

| File or directory | Purpose |
| --- | --- |
| `src/index.html` | Personal information, introduction, sections, links, and page metadata |
| `src/styles.css` | Responsive layouts and theme colors |
| `src/theme.js`, `src/main.js` | Saved theme, navigation disclosure, and active section |
| `src/assets/` | Approved public artwork, screenshots, profile image, and résumé |
| `src/certificates.json` | Editable list of approved certificates |
| `scripts/build.mjs`, `scripts/site.test.mjs` | Static build, asset allowlist, and content checks |
| `.github/workflows/pages.yml` | GitHub Pages build and deployment |

- **Personal information.** Edit `src/index.html` and update the résumé and sharing image when the name, title, or contact information changes. Keep the introduction between 100 and 150 words.
- **Profile photo.** Save a publication-approved photograph as `src/assets/profile/profile.webp`. The build substitutes it for the initials. A square image around 640 × 640 pixels is sufficient.
- **Project screenshots.** Put an optimized WebP in `src/assets/projects/`, add its relative path to the asset list in `scripts/build.mjs`, and add a figure with descriptive alt text, caption, and intrinsic dimensions in `src/index.html`. Review the image for private data and publication rights.
- **Certificates.** Add an approved image to `src/assets/certificates/` and a JSON entry in `src/certificates.json` with `title`, `issuer`, `date`, `description`, and `image`. The image filename may use lowercase letters, digits, and hyphens, followed by `.webp`, `.png`, or `.jpg`.
- **Résumé and social links.** Replace `src/assets/resume/mark-ian-daguiso-resume.pdf` with the approved public PDF and update links in the hero and contact section. Use the public version without a private address or personal phone number.
- **Sharing image.** Replace `src/assets/social-preview.png` with a 1200 × 630 image and update its alternative text in `src/index.html` when the artwork changes.

## GitHub Pages

The intended repository is `sxnaa-sys/digital-portfolio`. With publication approval, push this standalone project on `main` and select **Settings → Pages → Build and deployment → GitHub Actions**. Run **Deploy portfolio to Pages** if needed after setup. The workflow uses the configured Pages URL for the canonical tag and sharing image. It uploads only `dist/`.

**Verified production URL** · Pending publication. The intended address is https://sxnaa-sys.github.io/digital-portfolio/. After deployment, test it in a signed-out browser and on another browser or device before submitting through eLMS.

For a local production-style build with canonical metadata, use:

```sh
PORTFOLIO_SITE_URL=https://sxnaa-sys.github.io/digital-portfolio/ npm run build
```

[GitHub Pages publishing source documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

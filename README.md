# KnowingClifford 3.0

A static, responsive portfolio for Clifford Onyango with five connected visitor perspectives:

- Recruiter
- Fellow Developer
- Behind the Code
- Adventure
- Just Browsing

## Technology

The existing repository was a static HTML/Tailwind page with no package or build system. KnowingClifford 3.0 keeps the GitHub Pages-compatible static architecture while separating content, presentation and routing:

- `index.html` - document shell, SEO metadata and accessible gallery dialog
- `content.js` - portfolio content
- `script.js` - hash routing and reusable render functions
- `style.css` - design system and responsive layouts
- `cv.html` - downloadable, printable CV

No build step or runtime dependencies are required.

## Local preview

```bash
python3 -m http.server 4173
```

Open `http://127.0.0.1:4173/`.

Hash routes are used for GitHub Pages compatibility:

- `#/recruiter`
- `#/developer`
- `#/personal`
- `#/adventure`
- `#/browse`

## Deployment

1. Commit the source files to the repository.
2. In GitHub, open **Settings > Pages**.
3. Select the `main` branch and `/ (root)` directory.
4. Save and wait for GitHub Pages to publish.

The existing production site must remain in place until the replacement has been reviewed and tested.

## Assets

Existing portfolio photographs remain in the repository. Key landing and profile images have WebP versions for lower transfer cost.

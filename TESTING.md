# KnowingClifford 3.0 testing report

## Automated checks

- Local HTTP serving verified with `python3 -m http.server`.
- Key HTML documents parsed successfully with the Python HTML parser.
- Local asset references in `index.html` and `content.js` checked for missing files.
- JavaScript syntax was not executable in the environment because Node.js was not installed.

## Manual verification checklist

Test on a current desktop and mobile browser:

- Home page loads and all five cards route correctly.
- Browser Back/Forward restores the selected perspective.
- Recruiter sections include experience, education, certifications, skills and CV.
- Developer projects include public repositories and live links where available.
- Behind the Code galleries open, close and navigate by keyboard.
- Adventure destinations and highlights display without expired planned-date copy.
- Just Browsing links into all other perspectives.
- External links open in a new tab with secure link handling.
- Keyboard navigation reaches every interactive control.
- The focus indicator remains visible.
- Layout has no horizontal overflow at 320 px, 390 px, 768 px and 1280 px widths.
- The CV download opens and prints cleanly.

## Accessibility

The rebuild includes a skip link, semantic landmarks, visible keyboard focus, reduced-motion support, dialog labels and descriptive route controls. Automated contrast and screen-reader testing should still be run with a browser accessibility tool before production deployment.

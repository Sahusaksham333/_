# Saksham Sahu — Personal AI Engineering Portfolio (Inexa v2.0.0 Theme)

Built strictly on the **Inexa v2.0.0** visual design system (`DM Sans`, `#8054ff` primary, `#f0f4e9` secondary light, `#222222` headings, `#666666` body, `#1c1e19` dark mode, Bootstrap 5, `index-3.html` structural flow).

## Project Structure
- `index.html` — Semantic HTML5 portfolio with SEO, Open Graph, and JSON-LD metadata
- `css/inexa-theme.css` — Exact Inexa v2.0.0 light & dark design tokens and responsive styles
- `js/portfolio-data.js` — Central configuration for profile, expertise, projects, education, experience, and research interests
- `js/main.js` — Theme persistence, filters, project modal, live GitHub API with static fallback, form validation, scrollspy, and back-to-top
- `assets/images/saksham-portrait.jpg` — Cropped authentic portrait photograph

## Run Locally
```bash
python3 -m http.server 8080
```
Then open `http://localhost:8080` in your browser.

## Deploy to GitHub Pages (`Sahusaksham333/_`)
Unzip into your repository root and push to `main`:
```bash
git add .
git commit -m "Deploy Inexa v2.0.0 AI Engineering portfolio"
git push origin main
```

# Parth Vaity — Portfolio

Single-page scrollable portfolio built with plain HTML, CSS, and JavaScript for zero-config hosting on **GitHub Pages**.

## Features

- Sticky navigation bar with smooth scrolling and active tab highlighting for **Home**, **About Me**, **Interests**, **Projects**, and **Contact**.
- Filterable project showcase populated with projects from GitHub and local workspaces.
- One-click email copy button in the Contact section.
- Built-in live theme preview switcher with 5 themes:
  1. `terminal` — Terminal Dark (default)
  2. `editorial` — Editorial Light
  3. `tokyo` — Tokyo Night
  4. `swiss` — Swiss Minimal
  5. `nord` — Nordic Slate

## Preview Locally

Open `index.html` directly in a browser, or run a local static server:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Customize

1. **Choose a permanent theme:** Set `<html lang="en" data-theme="...">` in `index.html` to your chosen theme ID (`terminal`, `editorial`, `tokyo`, `swiss`, or `nord`). You can then remove the `.theme-switcher` block from `index.html` (and matching JS/CSS) if you prefer not to show the preview button.
2. **Edit content:** Update the bio, project descriptions, and links (LinkedIn, Resume, and local-only project repos) directly in `index.html`.

## Deploy to GitHub Pages

1. Create a **public** repository on GitHub named **`ParthVaity.github.io`** (do not initialize it with a README).
2. Connect and push this repository:

   ```powershell
   git remote add origin https://github.com/ParthVaity/ParthVaity.github.io.git
   git push -u origin main
   ```

3. On GitHub, verify **Settings → Pages → Build and deployment** is set to **Deploy from a branch** (`main` / `/ (root)`). Your site will be live at `https://parthvaity.github.io/`.

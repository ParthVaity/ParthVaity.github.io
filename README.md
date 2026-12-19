# Parth Vaity — Portfolio

Single-page scrollable portfolio built with plain HTML, CSS, and JavaScript for zero-config hosting on **GitHub Pages**.

## Features

- Sticky navigation bar with smooth scrolling and active tab highlighting for **Home**, **Projects**, **Experience**, **Interests** (Academic & Non-Academic), **Education**, and **Contact**.
- Featured showcase for the **C++20 Limit Order Book** and **CUDA GPU Ray Tracer (RTX 4050 `sm_89`)**, plus an expandable **More Projects** archive grouped into Course, Reading, and Personal projects.
- One-click email copy button in the Contact section.
- Shiny Rayquaza × Pokédex theme (`#09090c` obsidian base, `#f5c542` gold accents, `#f87171` crimson highlights, inline Poké Ball SVG, `Press Start 2P` + `Inter` + `JetBrains Mono`).

## Preview Locally

Open `index.html` directly in a browser, or run a local static server:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Customize

Edit the experience template cards, academic & non-academic interests, project descriptions, and links (LinkedIn, Resume, and local-only project repos) directly in `index.html`. Adjust colors or typography via CSS custom properties in `:root` inside `styles.css`.

## Deploy to GitHub Pages

1. Create a **public** repository on GitHub named **`ParthVaity.github.io`** (do not initialize it with a README).
2. Connect and push this repository:

   ```powershell
   git remote add origin https://github.com/ParthVaity/ParthVaity.github.io.git
   git push -u origin main
   ```

3. On GitHub, verify **Settings → Pages → Build and deployment** is set to **Deploy from a branch** (`main` / `/ (root)`). Your site will be live at `https://parthvaity.github.io/`.

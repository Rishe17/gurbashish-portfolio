# Gurbashish Portfolio (`gurbashish-portfolio`)

Personal software engineering portfolio built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS v4**, deployed on Vercel.

![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)

- **Live Site (Vercel):** https://gurbashish-portfolio.vercel.app
- **Mirror (GitHub Pages):** https://rishe17.github.io/gurbashish-portfolio/

---

## Features & Architecture

Single-page static site with data-driven sections defined in `src/data/portfolioData.ts`, featuring an interactive project modal, skill-to-project filtering, `Cmd/Ctrl + K` command palette, theme switcher (dark/light), scroll progress indicator, and downloadable resume PDF.

```mermaid
flowchart LR
    DATA["portfolioData.ts\n(Profile, Projects, Skills, Timeline)"] --> APP["App.tsx\n(State, Theme, Filters, Shortcuts)"]
    APP --> UI["Sections\n(Hero, About, Projects, Skills,\nExperience, Contact)"]
    APP --> MODALS["Overlays\n(ProjectModal, CommandPalette)"]
```

---

## Tech Stack

| Layer | Technologies (`package.json`) |
| :--- | :--- |
| **Framework** | React 19, TypeScript 5.7 |
| **Build & Styling** | Vite 6, Tailwind CSS 4 (`@tailwindcss/vite`), `lucide-react` |
| **Hosting** | Vercel |

---

## Quickstart

```bash
# Install dependencies
npm install

# Run local dev server
npm run dev

# Type-check and build production bundle
npm run build

# Preview built bundle locally
npm run preview
```

---

## Project Structure

```text
gurbashish-portfolio/
├── public/                 # Static resume PDF asset
├── src/
│   ├── data/portfolioData.ts
│   ├── components/         # Section & modal components
│   ├── utils/sound.ts      # Optional UI click feedback
│   ├── App.tsx             # Root layout, theme & Cmd/Ctrl+K state
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

## License

MIT — see [LICENSE](LICENSE).

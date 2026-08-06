# ImageEnhance — AI Image Enhancer Landing Page

A futuristic landing page for an AI-powered image enhancement web app.
Built with React + Vite + Tailwind CSS. Deep blue + neon purple theme.

## Features
- Animated badge with glowing dot
- Playfair Display serif headline with gradient text
- Draggable before/after image comparison slider
- Live sharpness + brightness analysis bars
- Upscale toggle (1x / 2x / 4x)
- Contrast range slider
- Enhance + Save buttons with feedback states
- Glassmorphism panels, grid background, soft glows
- Fully responsive (mobile + desktop)

## Folder Structure

```
image-enhancer/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
│   └── vite.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    └── components/
        ├── Hero.jsx
        ├── ImageSlider.jsx
        └── ControlPanel.jsx
```

## Setup & Run

```bash
# 1. Unzip the project
unzip image-enhancer.zip
cd image-enhancer

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev

# 4. Open in browser
# http://localhost:5173
```

## Build for Production

```bash
npm run build
npm run preview
```

## Tech Stack
- React 18
- Vite 5
- Tailwind CSS 3
- Google Fonts (Playfair Display + DM Sans)

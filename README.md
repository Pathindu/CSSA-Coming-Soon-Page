# CSSA Official Website — Coming Soon

Official **Coming Soon** landing page for the **Computer Science Students' Association (CSSA), University of Kelaniya**.

## Project Structure

```text
Web/
├── index.html                    # Main landing page entry point
├── assets/
│   ├── css/
│   │   └── main.css              # Custom keyframe animations & ambient background styles
│   ├── images/
│   │   ├── cssa-logo.png         # Official CSSA horizontal logo (transparent PNG)
│   │   └── working.svg           # Animated developer illustration above hero heading
│   └── js/
│       ├── tailwind.config.js    # Tailwind CSS theme & CSSA brand color palette (#1C2E78)
│       └── countdown.js          # Live launch countdown timer & dynamic copyright year
└── README.md
```

## Preview & Deployment

- **Local Preview**: Open `index.html` directly in any modern browser or serve the root folder with a local dev server (e.g., VS Code Live Server).
- **Static Hosting**: Deploy the root directory directly to any static host (University web server, GitHub Pages, Netlify, Cloudflare Pages, or Vercel).

## Configuration

- **Launch Date & Time**: Edit `LAUNCH_DATE_ISO` in `assets/js/countdown.js` (currently set to `2026-12-14T12:00:00+05:30`).
- **Brand Colors**: Edit the `cssa` color tokens in `assets/js/tailwind.config.js`.
- **Social Links**: Footer links point to CSSA's official Facebook, LinkedIn, and Instagram pages in `index.html`.

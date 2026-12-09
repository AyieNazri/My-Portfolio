# Muhammad Aryzam — CyberPixel 2077 Portfolio

A hand-crafted **Retro Pixel Art × Cyberpunk 2077** portfolio website built with zero build dependencies (pure HTML, CSS, and JavaScript).

## Included Features
- **Cyberpunk 2077 × 16-Bit Pixel Art UI:** Night City obsidian palette (`#07080d`), Cyber Yellow (`#fcee0a`), Netrunner Cyan (`#00f0ff`), Crimson (`#ff003c`), chamfered pixel panels, toggleable **CRT Scanlines**, and optional **8-Bit Web Audio SFX**.
- **Brief Video Section (`MODULE 02 // HOLO_REEL.MP4`):** Embedded 9:16 vertical player using `assets/video/aryzam-story.mp4`.
- **Interactive Inline Snake-Head (`MODULE 06 // PROJECTS.ROM`):**
  - **Click-to-Play Cover Frame:** Clicking the `ROM-01` placeholder artwork launches the HTML5 GameMaker build (`assets/games/snake-head/index.html`) directly inside the frame.
  - **Play / Pause / Restart / Expand:** Freeze-frame pause & resume via `postMessage` (`requestAnimationFrame` + WebAudio suspend/resume), restart, fullscreen/modal expand, plus the standalone `assets/downloads/Snake-Head-Win64.zip` download.
- **Privacy Censorship:** Phone number and Malaysian IC / MyKad are permanently omitted from source code and rendered as `[REDACTED]` placeholders.

## Preview Locally
Because GameMaker HTML5 loads scripts and `audio-worklet.js`, serve the folder over HTTP (for example using VS Code Live Server, GitHub Pages, Vercel, or Netlify) rather than opening `file://` directly.

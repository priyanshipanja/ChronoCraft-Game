# ChronoCraft: Temporal Shift – 2D Dimension-Shifting Platformer

![HTML5](https://img.shields.io/badge/HTML5-Canvas%202D-E34F26?style=flat-square&logo=html5&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-Modern%20UI-1572B6?style=flat-square&logo=css3&logoColor=white)
![Web Audio](https://img.shields.io/badge/Audio-Procedural%20Web%20Audio%20API-9cf?style=flat-square)
![Status](https://img.shields.io/badge/Status-Complete-brightgreen?style=flat-square)

An innovative 2D puzzle-platformer built from scratch in vanilla HTML5 Canvas, modern CSS, and JavaScript. Players navigate an unstable timeline by instantaneously shifting between two historical eras (**Ancient Ruins** and **Cyber Era**) in real-time, preserving velocity and momentum to solve complex traversal challenges.

---

## 🎮 Core Game Mechanics

- **Instantaneous Temporal Shift (`SPACE`):**
  - Shift between the **Ancient Era** (crumbling stone monoliths, mossy ledges, acidic bogs) and the **Cyber Era** (high-tech alloy walkways, laser security barriers, and kinetic gravity pads).
  - Phased platforms are visible as translucent "ghost silhouettes," allowing players to scout and plan their trajectory before phase shifting.
- **Momentum Preservation:**
  - Shifting time mid-air preserves full horizontal and vertical physics velocity. Jump from an Ancient precipice, shift mid-jump, and stick the landing on a futuristic energy beam!
- **Procedural Sound Engine (`audio.js`):**
  - Built entirely with the native **Web Audio API** using real-time mathematical oscillators (sine, sawtooth, square waves). Zero external MP3/WAV files required.
- **Dynamic Particle & Ripple FX:**
  - Temporal expansion shockwaves, dimensional phase-dust particles, and running shadow trails.
- **Chrono Shards & Rating System:**
  - 15 collectible temporal shards scattered across 5 crafted levels.
  - Final ranking calculated based on total shards collected and respawn counts (e.g. *Time Lord*, *Chrono Architect*, *Temporal Traveler*).

---

## 🕹️ Controls

| Key | Action |
|---|---|
| `A` / `D` or `←` / `→` | Move Left / Right |
| `W` / `↑` | Jump |
| `SPACE` | **Shift Timeline** (Ancient ↔ Cyber) |
| `R` | Quick Respawn |

---

## 🗺️ Levels Overview

1. **Level 1: Temporal Awakening** – Introduction to dimension shifting across crumbling voids.
2. **Level 2: The Sunken Canyon** – Mid-air momentum leaps across acidic chasms and plasma floors.
3. **Level 3: Paradox Spire** – Navigating laser barriers and kinetic bounce pads.
4. **Level 4: Vertigo Reactor** – Vertical ascent demanding rapid rhythm phase shifts.
5. **Level 5: The Singularity Convergence** – The ultimate gauntlet testing timing, precision, and spatial reasoning.

---

## 🚀 Running the Game

No dependencies or build steps required! Simply open `index.html` in any modern web browser:

```bash
# Clone the repository
git clone https://github.com/priyanshipanja/ChronoCraft-Game.git

# Navigate into the project folder
cd ChronoCraft-Game

# Open in your default browser (macOS/Linux/Windows)
start index.html   # Windows
open index.html    # macOS
xdg-open index.html # Linux
```

Or deploy directly to **GitHub Pages**, **Vercel**, or **Netlify** with zero configuration.

---

## 📂 Project Architecture

```
ChronoCraft-Game/
├── index.html        # Main game viewport, HUD overlays, and modal dialogues
├── style.css         # Dark cyberpunk HUD theme and responsive canvas presentation
├── audio.js          # Procedural Web Audio API sound synthesis engine
├── levels.js         # 5 handcrafted levels with dimensional platform data
├── game.js           # Physics engine, AABB collision, particles, and rendering pipeline
└── README.md         # Comprehensive game documentation
```

---

## 📜 License

MIT License © [Priyanshi Panja](https://github.com/priyanshipanja)

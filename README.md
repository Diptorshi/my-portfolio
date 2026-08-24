<div align="center">

# 🎮 THE HXNI NEXUS
### *An Immersive 3D Sketchbook & Spatial Portfolio Experience*

[![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org/)
[![GSAP](https://img.shields.io/badge/GSAP_3-88CE02?style=for-the-badge&logo=greensock&logoColor=white)](https://greensock.com/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)

<br />

<!-- Hero Section Screenshot -->
<p align="center">
  <img src="./screenshots/hero-preview.png" alt="The HXNI Nexus 3D Hero Viewport" width="100%" style="border-radius: 12px; box-shadow: 0 10px 30px rgba(0,0,0,0.3);" />
</p>

*Crafted with passion by **Syed Hassan Dildar (HXNI)** — Full Stack Developer & Designer*

---

[View Projects](#-featured-projects) • [Tech Stack](#-tech-stack--architecture) • [Getting Started](#-getting-started) • [Contact](#-connect--contact)

</div>

<br />

## 🌟 Overview

**The HXNI Nexus** is a next-generation interactive portfolio that transforms traditional web browsing into a gamified spatial exploration. Built with **React 19**, **Three.js**, **React Three Fiber**, and **GSAP**, this experience merges hand-drawn sketchbook aesthetics with cutting-edge WebGL rendering.

Users navigate through dynamic 3D architectural spaces, open doors to distinct exhibition rooms, interact with physical 3D objects, and explore full-stack projects in a tactile environment.

---

## ✨ Key Features

- 🎨 **Hand-Drawn Sketchbook Shader Engine**: Custom ink-line shaders, authentic paper bump mapping, and organic stroke rendering across all 3D geometries.
- 🕹️ **Interactive Spatial Navigation**: Fluid camera choreography, 3D doorway portals, physics-responsive objects, and seamless room-to-room transitions.
- 🖼️ **Interactive 3D Hanging Gallery**: Clothesline presentation system featuring flip-card animations, real-time texture reveals, and direct project links.
- ☁️ **Infinite Sky Storytelling Experience**: Parallax cloud horizons with floating typographic milestones tracing educational and technical journeys.
- 📬 **Interactive 3D Contact Chamber**: Floating message barrels, physics-based bottle dispatch, real-time form validation, and direct email triggers.
- ⚡ **Ultra-Optimized Performance**: 60 FPS rendering pipeline, progressive asset preloading, adaptive device tiers, and WebP compression.

---

## 📸 Hero Section & Visual Tour

<div align="center">

| 3D Sketchbook Corridor | Interactive Spatial Rooms |
| :---: | :---: |
| Dynamic floating letters, hand-drawn avatar, and interactive sketches | Seamless portals connecting Gallery, About Sky, Studio, and Contact |

</div>

---

## 🛠 Tech Stack & Architecture

### Core Technologies

| Category | Technologies |
|---|---|
| **Frontend Framework** | React 19, React DOM, Vite 8 |
| **3D & WebGL Engine** | Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`) |
| **Post-Processing & Shaders** | React Three Postprocessing, Custom GLSL Shaders |
| **Animation & Motion** | GSAP 3 (GreenSock), ScrollTrigger, Observer, Flip |
| **Styling & Assets** | SCSS/SASS, Tailwind CSS Tokens, Custom Hand-Drawn Fonts |
| **Sound & Telemetry** | Three.js PositionalAudio, R3F-Perf Monitoring |

---

## 🚀 Featured Projects

| # | Project | Category | Tech Stack | Repository |
|---|---|---|---|---|
| **01** | **The 3D Nexus** | Immersive Three.js Portfolio | React, Three.js, R3F, GSAP, TS | [GitHub](https://github.com/Hxni786) |
| **02** | **Editorial Excellence** | Boutique Full-Stack E-Commerce | React, Node.js, Express, MySQL | [GitHub](https://github.com/Hxni786/Hxni-Ecommerce-Store) |
| **03** | **Bespoke E-store 2.0** | Luxury Mobile Commerce | React Native, Expo, REST API | [GitHub](https://github.com/Hxni786/E-store2) |
| **04** | **TicketVerse** | Event Booking & Seating Engine | React Native, Node.js, MySQL | [GitHub](https://github.com/Hxni786/Ticket-Booking-App) |
| **05** | **NIXH Social** | Multi-User Social Network | React Native, Firebase, Node.js | [GitHub](https://github.com/Hxni786/Nixh-A-social-Media-App) |
| **06** | **hxni Express** | Parallax Food Delivery Experience | React Native, Expo, GSAP | [GitHub](https://github.com/Hxni786/A-food-Delivery-App-hxni-express) |
| **07** | **Spice with Hassan** | Restaurant Ordering & Reservations | React Native, Express, MySQL | [GitHub](https://github.com/Hxni786/-A-Restaurant-App-Spice-with-Hassan) |
| **08** | **Nixh Food 2.0** | Scalable Order Tracking Platform | React Native, Node.js, Express | [GitHub](https://github.com/Hxni786/Food-Delivery-app-2) |
| **09** | **Hxni Finance** | Asset Tracking & Expense Analytics | React Native, MySQL, Chart.js | [GitHub](https://github.com/Hxni786/Expense-Tracker) |
| **10** | **Hxnix Social** | Developer Community Platform | React Native, Firebase, Express | [GitHub](https://github.com/Hxni786/Hxnix-Social-Media-App) |

---

## 💻 Getting Started

### Prerequisites

- **Node.js**: `v18.0.0` or higher
- **npm** or **pnpm** / **yarn**

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Hxni786/the-hxni-nexus.git
   cd the-hxni-nexus
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:3000` to view the 3D world.

4. **Build for production:**
   ```bash
   npm run build
   ```

5. **Preview production build:**
   ```bash
   npm run preview
   ```

---

## 📂 Project Structure

```text
├── public/
│   ├── fonts/               # Custom hand-drawn typography (CabinSketch, RubikScribble)
│   ├── images/
│   │   └── projects/        # Optimized WebP project previews
│   ├── sounds/              # Spatial sound effects and ambient tracks
│   └── textures/            # Hand-drawn UV textures, sketches, and shaders
├── screenshots/
│   └── hero-preview.png     # Visual preview for documentation & social cards
├── src/
│   ├── components/
│   │   ├── canvas/          # Three.js / R3F Canvas components
│   │   │   ├── corridor/    # 3D hallway, avatar, floating typography, doodles
│   │   │   ├── entrance/    # Interactive doors & opening transitions
│   │   │   └── rooms/       # Gallery, About Sky, Studio, and Contact rooms
│   │   └── ui/              # Screen reader overlays, navigation, preloader
│   ├── data/                # Project catalogs, technical skills, career journey
│   ├── hooks/               # Virtual routing, metadata manager, device detection
│   ├── sections/            # 2D fallback and overlay presentation sections
│   ├── App.jsx              # Root scene coordinator & viewport manager
│   └── main.jsx             # React entry point
└── package.json
```

---

## 📬 Connect & Contact

<div align="center">

**Syed Hassan Dildar (HXNI)**  
*Full Stack Developer & Designer • Abasyn University (CS 2024–2028)*

[![Email](https://img.shields.io/badge/Email-msgoat550%40gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:msgoat550@gmail.com)
[![Instagram](https://img.shields.io/badge/Instagram-@the.cipher.stack-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/the.cipher.stack)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Syed_Hassan_Dildar-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/syed-hassan-dildar-b40649400)
[![GitHub](https://img.shields.io/badge/GitHub-Hxni786-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Hxni786)

</div>

---

<div align="center">
  <sub>Designed with intention • Engineered for performance • © 2026 Syed Hassan Dildar (HXNI)</sub>
</div>

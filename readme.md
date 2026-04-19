<div align="center">
  <h1>♟️ WebGL Masterpiece: 3D Chess Realm</h1>
  <p><em>Crafting the Future of Browser-Based Gaming with Elite-Tier 3D Rendering</em></p>

  <img src="https://img.shields.io/badge/Three.js-Black?logo=three.js" alt="Threejs"/>
  <img src="https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white" alt="Vite"/>
  <img src="https://img.shields.io/badge/GSAP-88CE02?logo=greensock&logoColor=white" alt="GSAP"/>
  <img src="https://img.shields.io/badge/Web_Workers-00599C?logo=webassembly&logoColor=white" alt="Web Workers"/>
</div>

<br />

Welcome to the **3D Chess Realm**, an incredibly immersive, state-of-the-art WebGL chess experience engineered with uncompromised performance and hyper-realistic aesthetics. Built with the finesse typical of global top-tier engineering standards, this project seamlessly blends classical board games into the modern digital era utilizing the staggering capabilities of **Three.js** and **GSAP**.

This isn't just a game; it's a testament to out-of-the-box creative web development and optimization.

## 🌟 Visionary Features

*   **Ultra-Realistic Assets:** Leveraging elite-tier `KTX2` Basis Universal texture transcoding and `DRACO` geometry compression. It enforces maximum visual fidelity while decimating VRAM constraints and network load times.
*   **Silky Smooth Cinematics:** All chess piece movements, dynamic camera pivots, and UI transitions are exquisitely choreographed natively through `GSAP`, delivering cinematic 60FPS fluid motion.
*   **Asynchronous AI Integration:** We don't just calculate moves; we thread Web Workers natively via **Vite** leveraging the legendary `Stockfish` chess engine—ensuring the main thread never blocks while your opponent thinks asynchronously.
*   **Bulletproof Game Logic:** Under the hood rests a hardened implementation of `chess.js`, computing complex edge cases like *en passant* captures, pawn promotions, and Checkmate mathematics instantly.
*   **Flawless Architecture:** Fully optimized with modular ES imports, DOM-hardened Event Hooks, and pristine WebGL garbage collection `dispose()` cycles completely guarding against long-term memory leaks. 

---

## 🏗️ Codebase Architecture

The project has been scaled into a pristine, enterprise-ready modular structure optimized for the Vite bundler:

```text
3D-Chess/
├── 📂 public/            # Static unbundled deployment assets
│   ├── 📂 assets/        # Visual imagery, manifest icons, and 3D GLB Models
│   ├── 📂 ktx2/          # High-fidelity Basis-transcoded textures and environment HDRI
│   ├── 📂 basis/         # Essential KTX2 web-assembly GPU transcoders
│   ├── 📂 draco/         # GLTF compression Draco decoders (WASM)
│   └── 📄 manifest.json  # PWA Configuration bindings
├── 📂 src/               # Application-specific decoupled JavaScript modules
│   ├── 🤖 AI/
│   │   └── StockfishBot.js # Web Worker abstraction mapping Stockfish messaging & promises
│   └── 🛠️ Utils/
│       └── UIHelpers.js    # DOM interaction handlers, shuffling facts, and menu views
├── 📂 stockfish/         # Localized Stockfish core engine scripts for offline AI calculations
├── 📂 jsm/               # Three.js localized addons (Loaders, Controls)
├── 📄 main.js            # The Core GPU Render Loop & Scene Initialization Hook
├── 📄 index.html         # Application Root and CSS DOM mappings
├── 📄 style.css          # Vanilla CSS utilizing glass-morphism and animation tokens
├── 📄 package.json       # Strict NPM Dependency tracking (chess.js, GSAP, vite)
└── 📄 vite.config.js     # Path aliasing securing legacy 'three/addons' imports during build
```

---

## 📸 In-Game Perspectives

### The Arena
![Environment](screenshots/Image1.png)

### Cinematic Strategy
![Pieces and Animation](screenshots/Image2.png)

### Vertical Oversight
![Automatic Player](screenshots/Image3.png)

---

## 🚀 Getting Started

Launch instantly using the modernized build architecture. No heavy setups, just pure execution.

1. **Clone** this repository directly onto your machine:
```bash
git clone https://github.com/Anish1279/3D-Chess.git
```

2. **Boot** the optimized development pipeline:
```bash
npm install
npm run dev
```

3. **Engage** the match natively rendered at `http://localhost:5173`.
*(Note: To prepare this engine for an enterprise deployment, execute `npm run build` to tree-shake and compress all modular artifacts).*

---

## 🧠 Future Capabilities
- **WebSocket Matrix:** Seamless persistent multiplayer integrating real-time Socket.io websockets.
- **Dynamic HDRI Ecosystems:** Custom environment-mapped lighting skins (Cyberpunk, Classical Wood, Minimalist Glass).
- **WebXR Immersion:** True spatial computing and Haptic VR hand-tracking interactions.

<br />

<div align="center">
  <p><em>Engineered completely out-of-the-box. Handcrafted to shatter the boundaries of modern browsers.</em></p>
</div>
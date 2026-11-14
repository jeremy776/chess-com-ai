# ♟️ Chess AI Arena

<div align="center">

![React](https://img.shields.io/badge/React-19-blue?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-fast-F69220?logo=pnpm&logoColor=white)
![Oxlint](https://img.shields.io/badge/Oxlint-Passing-green?logo=oxc&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-purple)
![PRs Welcome](https://img.shields.io/badge/PRs-Welcome-brightgreen)

**A lightweight, responsive, and aesthetic Chess.com clone featuring AI bot personalities, authentic Synthwave/Miami Dusk styling, dynamic comic dialogue, and realistic sound effects.**

> 🔬 **Research & Reverse Engineering Project**:  
> Project ini dibuat dan dikembangkan sebagai studi riset (*experimental reverse engineering*) untuk membedah, menganalisis, dan merekonstruksi cara kerja AI Engine serta kepribadian bot pada platform [Chess.com Play Computer](https://www.chess.com/play/computer) menggunakan bantuan instrumen **REA** (*Reverse Engineering Assistant*).

[Live Demo](#-getting-started) • [Research & Reverse Engineering](#-research--reverse-engineering-with-rea) • [Features](#-key-features) • [Bot Roster](#-bot-roster) • [AI Architecture](#-ai-engine-architecture) • [Contributing](#-contributing)

</div>

---

## 🌟 Highlights

Chess AI Arena brings the full desktop Chess.com bot-match experience into a fast, standalone, and privacy-respecting client:
- **No account required**: Play immediately as a **Guest** without login or signup modals.
- **Synthwave Sunset Palm Aesthetic**: High-resolution Miami Dusk backdrop, translucent frosted-glass panels (`backdrop-filter: blur`), and vibrant Ocean Teal chessboard.
- **Authentic SFX**: Audio feedback for moves, captures, checks, checkmates, and game endings.
- **Dynamic Dialogue**: Comic-style speech bubbles with personality-driven lines that react to in-game events.

---

## 🔬 Research & Reverse Engineering with REA

Project ini berawal dari eksplorasi mendalam menggunakan **REA** (*Reverse Engineering Assistant*) terhadap endpoint dan bundel web [Chess.com Play Computer](https://www.chess.com/play/computer) untuk mengungkap arsitektur sistem catur AI modern:

### 1. Dekonstruksi Cara Kerja AI Engine Chess.com
Melalui analisis alur runtime JavaScript dan inspeksi payload:
- **Client-Side Engine & WASM vs Worker**: Chess.com menggunakan perpaduan Web Workers dengan engine Stockfish (berbasis WebAssembly / Emscripten) untuk bot tingkat lanjut, serta modul evaluasi yang disesuaikan untuk bot pemula hingga menengah.
- **Bot Persona & Heuristics Tuning**: Bot tidak hanya bermain dengan "kedalaman langkah" murni, melainkan diatur melalui parameter kepribadian:
  - *Depth Limiter*: Membatasi horizon pencarian (misal: bot pemula dibatasi ke depth 1-2).
  - *Blunder Injection Frequency*: Probabilitas memilih langkah suboptimal secara acak agar terkesan manusiawi.
  - *Specialty & Opening Biases*: Bot seperti **TJ** (1800) memiliki bias pembukaan *Barnes Opening* (`1. f3 e6`), sementara **Nelson** (1300) diprogram untuk melancarkan serangan dini agresif menggunakan Queen (`queenAttackBias`).
  - *Contextual Dialogue Triggers*: Kalimat dialog bot terikat pada status papan (`onStart`, `onCapture`, `onCheck`, `onBlunder`, `onWin`, `onLose`).

### 2. Rekonstruksi & Asset Mapping
Menggunakan inspeksi REA terhadap bundel CDN resmi:
- **Tema Visual**: Menemukan dan memetakan tekstur asli latar belakang Synthwave Miami Dusk, palet papan Ocean Teal, dan set bidak vektor 12-karakter (`nw662`).
- **Audio Feedback**: Mengidentifikasi URL audio resmi untuk feedback langkah (`move-self`, `move-opponent`, `capture`, `check`, `game-win`, `game-lose`).
- **Bot Avatars**: Memanfaatkan metadata publik dan CDN gambar resmi (`images.chesscomfiles.com`) untuk merender profil karakter bot otentik.

Hasil analisis ini kemudian direkonstruksi secara modular dalam implementasi React 19 + Minimax Engine di proyek ini.

---

## 🚀 Key Features

- 🤖 **Interactive Bot Personalities**: Challenge bots of varying skill levels from novice (300 ELO) to grandmaster (2500 ELO).
- 🔄 **Instant Restart on Opponent Change**: Switching bots automatically resets the board, move history, and timers for a fresh challenge.
- 📐 **Dynamic Viewport Scaling**: Chessboard automatically scales to fit viewport height and width seamlessly (`min(calc(100vh - 96px), 740px)`).
- 📜 **Move History with Figurines**: Standard algebraic notation enriched with chess figurines (e.g., `♘f3`, `♝d7`, `♛a5+`).
- 📖 **Dynamic Opening Recognition**: Detects openings like the *Barnes Opening*, *Sicilian Defense*, *French Defense*, *King's Pawn*, and more.
- 💡 **Tactical Tools**:
  - 🏳️ **Resign**: Forfeit match with proper ELO/outcome logging.
  - ↩️ **Undo**: Take back pairs of moves to explore alternative continuations.
  - 💡 **Hint**: Get engine-recommended next moves evaluated in real time.
- 🏆 **Celebratory Victory FX**: Confetti explosions and sound cues upon delivering checkmate.

---

## 🤖 Bot Roster

| Bot | ELO | Style / Specialty | Signature Opening | Quote Preview |
| :--- | :---: | :--- | :--- | :--- |
| **TJ** | 1800 | Competitive, Tactical | Barnes Opening (`1. f3 e6`) | *"You're trying to muscle in on my chess turf?"* |
| **Marko** | 300 | Friendly, Learning Basics | King's Pawn / Sicilian | *"Mari kita lancarkan serangan."* |
| **Martin** | 400 | Blunder-prone, Casual | Loose Pawn Moves | *"Halo! Aku baru belajar catur, semoga beruntung!"* |
| **Nelson** | 1300 | Hyper-aggressive Queen | Early Queen Attacks | *"Awas ya, menteriku akan datang sangat cepat!"* |
| **StockBot** | 2500 | Deep Alpha-Beta Search | Engine Book | *"Kalkulasi optimal telah ditentukan."* |

---

## 🛠️ Tech Stack

- **Frontend**: [React 19](https://react.dev/) + Hooks (`useState`, `useCallback`, `useMemo`, `useRef`)
- **Build Tool**: [Vite 8](https://vite.dev/) with Hot Module Replacement (HMR)
- **Package Manager**: [pnpm](https://pnpm.io/)
- **Chess Engine & Validation**: [chess.js](https://github.com/jhlywa/chess.js) (FIDE rules, legal move generation, threefold repetition, stalemate)
- **Icons**: [lucide-react](https://lucide.dev/)
- **VFX**: [canvas-confetti](https://www.npmjs.com/package/canvas-confetti)
- **Code Quality**: [oxlint](https://oxc.rs/) (Next-generation high-speed linter)

---

## 📂 Project Structure

```text
chess-ai/
├── public/
│   ├── assets/
│   │   ├── chess-theme/      # Official piece sets (nw662), backgrounds, avatars, and SVG vectors
│   │   │   ├── user-image.svg
│   │   │   ├── tj.png
│   │   │   ├── marko.png
│   │   │   ├── martin.png
│   │   │   ├── background.png
│   │   │   └── {wp..bk}.png
│   │   ├── flags/            # High-res country flag icons (us, rs, id)
│   │   └── sounds/           # Move, capture, check, win, and lose audio
│   └── favicon.svg
├── src/
│   ├── ai/
│   │   └── chessEngine.js    # Minimax algorithm, Piece-Square Tables (PST), bot profiles
│   ├── components/
│   │   ├── BotSelectorModal.jsx   # Modal for selecting opponent bots
│   │   ├── Chessboard.jsx         # 8x8 interactive Ocean Teal board with move hints
│   │   ├── ChessPieces.jsx        # SVG/PNG piece renderer with drag/click interaction
│   │   ├── GameOverModal.jsx      # Victory/Defeat dialog with play again option
│   │   ├── GamePanel.jsx          # Speech bubble, move history, and action controls
│   │   ├── NavigationSidebar.jsx  # Left Chess.com navigation sidebar
│   │   └── PlayerHeader.jsx       # Player & bot profile headers, rating, material lead
│   ├── utils/
│   │   └── sound.js          # Audio playback cache and sound triggers
│   ├── App.jsx               # Main game state orchestrator
│   ├── index.css             # Complete Synthwave Sunset CSS stylesheet
│   └── main.jsx              # React DOM entry point
├── .oxlintrc.json            # Oxlint configuration
├── index.html                # HTML entry point
├── package.json
├── pnpm-lock.yaml
├── README.md
└── vite.config.js
```

---

## ⚡ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (version 18 or higher recommended)
- [pnpm](https://pnpm.io/) (`corepack enable` or `npm install -g pnpm`)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/chess-ai.git
   cd chess-ai
   ```

2. **Install dependencies**:
   ```bash
   pnpm install
   ```

3. **Start the development server**:
   ```bash
   pnpm dev
   ```
   Open `http://localhost:5173/` in your browser.

4. **Build for production**:
   ```bash
   pnpm build
   ```
   The compiled static files will be generated in the `dist/` directory.

5. **Run the linter**:
   ```bash
   pnpm lint
   ```

---

## 🧠 AI Engine Architecture

The bot decision engine is implemented in `src/ai/chessEngine.js`:

1. **Material & Positional Evaluation**:
   - Standard piece values: Pawn (100), Knight (320), Bishop (330), Rook (500), Queen (900), King (20,000).
   - **Piece-Square Tables (PST)**: Contextual incentives for controlling the center, developing knights/bishops early, maintaining king safety, and promoting pawns.

2. **Minimax with Alpha-Beta Pruning**:
   - Recursive depth search (`depth: 1` for beginner bots up to `depth: 3`+ with positional weighting for higher tiers).
   - Prunes branches that cannot influence the final decision, dramatically optimizing execution speed.

3. **Human-like Personality Quirks**:
   - **Blunder Rate**: Low-tier bots (e.g. Marko & Martin) have probabilistic blunder injections to mimic novice play.
   - **Aggressive Biases**: Nelson prioritizes rapid Queen sorties (`queenAttackBias`).
   - **Opening Scripts**: TJ initiates the Barnes Opening (`f3`/`e6`) before transitioning to tactical evaluation.

---

## 🤝 Contributing

Contributions are welcomed! If you would like to help improve Chess AI Arena:

1. Fork the Project.
2. Create a Feature Branch (`git checkout -b feature/AmazingFeature`).
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the Branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for more information.

---

<div align="center">
  Crafted with ❤️ for chess enthusiasts and developers.
</div>

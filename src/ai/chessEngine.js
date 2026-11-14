// Chess AI Engine with Bots matching Chess.com Screenshot
import { Chess } from 'chess.js';

export const PIECE_VALUES = {
  p: 100,
  n: 320,
  b: 330,
  r: 500,
  q: 900,
  k: 20000
};

// Piece-Square Tables (PST)
const PAWN_TABLE = [
  [0,  0,  0,  0,  0,  0,  0,  0],
  [50, 50, 50, 50, 50, 50, 50, 50],
  [10, 10, 20, 30, 30, 20, 10, 10],
  [5,  5, 10, 25, 25, 10,  5,  5],
  [0,  0,  0, 20, 20,  0,  0,  0],
  [5, -5,-10,  0,  0,-10, -5,  5],
  [5, 10, 10,-20,-20, 10, 10,  5],
  [0,  0,  0,  0,  0,  0,  0,  0]
];

const KNIGHT_TABLE = [
  [-50,-40,-30,-30,-30,-30,-40,-50],
  [-40,-20,  0,  0,  0,  0,-20,-40],
  [-30,  0, 10, 15, 15, 10,  0,-30],
  [-30,  5, 15, 20, 20, 15,  5,-30],
  [-30,  0, 15, 20, 20, 15,  0,-30],
  [-30,  5, 10, 15, 15, 10,  5,-30],
  [-40,-20,  0,  5,  5,  0,-20,-40],
  [-50,-40,-30,-30,-30,-30,-40,-50]
];

const BISHOP_TABLE = [
  [-20,-10,-10,-10,-10,-10,-10,-20],
  [-10,  0,  0,  0,  0,  0,  0,-10],
  [-10,  0,  5, 10, 10,  5,  0,-10],
  [-10,  5,  5, 10, 10,  5,  5,-10],
  [-10,  0, 10, 10, 10, 10,  0,-10],
  [-10, 10, 10, 10, 10, 10, 10,-10],
  [-10,  5,  0,  0,  0,  0,  5,-10],
  [-20,-10,-10,-10,-10,-10,-10,-20]
];

const ROOK_TABLE = [
  [0,  0,  0,  0,  0,  0,  0,  0],
  [5, 10, 10, 10, 10, 10, 10,  5],
  [-5,  0,  0,  0,  0,  0,  0, -5],
  [-5,  0,  0,  0,  0,  0,  0, -5],
  [-5,  0,  0,  0,  0,  0,  0, -5],
  [-5,  0,  0,  0,  0,  0,  0, -5],
  [-5,  0,  0,  0,  0,  0,  0, -5],
  [0,  0,  0,  5,  5,  0,  0,  0]
];

const QUEEN_TABLE = [
  [-20,-10,-10, -5, -5,-10,-10,-20],
  [-10,  0,  0,  0,  0,  0,  0,-10],
  [-10,  0,  5,  5,  5,  5,  0,-10],
  [-5,  0,  5,  5,  5,  5,  0, -5],
  [0,  0,  5,  5,  5,  5,  0, -5],
  [-10,  5,  5,  5,  5,  5,  0,-10],
  [-10,  0,  5,  0,  0,  0,  0,-10],
  [-20,-10,-10, -5, -5,-10,-10,-20]
];

const KING_TABLE_MID = [
  [-30,-40,-40,-50,-50,-40,-40,-30],
  [-30,-40,-40,-50,-50,-40,-40,-30],
  [-30,-40,-40,-50,-50,-40,-40,-30],
  [-30,-40,-40,-50,-50,-40,-40,-30],
  [-20,-30,-30,-40,-40,-30,-30,-20],
  [-10,-20,-20,-20,-20,-20,-20,-10],
  [20, 20,  0,  0,  0,  0, 20, 20],
  [20, 30, 10,  0,  0, 10, 30, 20]
];

const TABLES = {
  p: PAWN_TABLE,
  n: KNIGHT_TABLE,
  b: BISHOP_TABLE,
  r: ROOK_TABLE,
  q: QUEEN_TABLE,
  k: KING_TABLE_MID
};

export const BOTS = [
  {
    id: 'tj',
    name: 'TJ',
    title: 'Menengah',
    elo: 1800,
    flag: 'us',
    avatar: '🏀',
    avatarImage: '/assets/chess-theme/tj.png',
    panelImage: '/assets/chess-theme/tj.png',
    color: '#eab308',
    depth: 3,
    blunderRate: 0.08,
    bio: 'TJ bot berpengalaman dan kompetitif dari Chess.com.',
    quotes: {
      start: "You're trying to muscle in on my chess turf?",
      capture: "Taking my piece won't save you!",
      check: "Check! Watch your step on my block.",
      blunder: "Man, I didn't see that angle coming...",
      win: "That's how we run things around here!",
      lose: "Alright, respect. You got game."
    }
  },
  {
    id: 'marko',
    name: 'Marko',
    title: 'Pemula',
    elo: 300,
    flag: 'rs',
    avatar: '👨‍✈️',
    avatarImage: '/assets/chess-theme/marko.png',
    panelImage: '/assets/chess-theme/marko.png',
    color: '#06b6d4',
    depth: 1,
    blunderRate: 0.45,
    bio: 'Marko bot pemula yang ramah. Sedang belajar menyusun taktik dasar.',
    quotes: {
      start: 'Mari kita lancarkan serangan.',
      capture: 'Langkah taktis yang menarik!',
      check: 'Skak! Kamu membuatku harus waspada.',
      blunder: 'Waduh, aku tidak melihat langkah itu...',
      win: 'Hore, rencanaku berhasil dieksekusi!',
      lose: 'Pertahanan yang luar biasa!'
    }
  },
  {
    id: 'martin',
    name: 'Martin',
    title: 'Pemula',
    elo: 400,
    flag: 'us',
    avatar: '🌱',
    avatarImage: '/assets/chess-theme/martin.png',
    panelImage: '/assets/chess-theme/martin.png',
    color: '#10b981',
    depth: 1,
    blunderRate: 0.40,
    bio: 'Martin sering membiarkan perwiranya dimakan secara gratis.',
    quotes: {
      start: 'Halo! Aku baru belajar catur, semoga beruntung ya!',
      capture: 'Eits, jangan ambil pionku dong!',
      check: 'Wah skak! Gimana nih...',
      blunder: 'Waduh, aku salah langkah ya?',
      win: 'Hore! Aku menang? Kok bisa?!',
      lose: 'Selamat ya! Kamu jago banget!'
    }
  },
  {
    id: 'nelson',
    name: 'Nelson',
    title: 'Agresif',
    elo: 1300,
    flag: '🇳🇴',
    avatar: '⚡',
    color: '#3b82f6',
    depth: 2,
    blunderRate: 0.15,
    queenAttackBias: true,
    bio: 'Nelson sangat menyukai serangan cepat dengan Ratu.',
    quotes: {
      start: 'Awas ya, menteriku akan datang sangat cepat!',
      capture: 'Satu langkah lebih dekat ke kemenangan!',
      check: 'Skak! Bisakah kamu bertahan?',
      blunder: 'Ah sial, rencanaku gagal...',
      win: 'Hahaha, serangan kilatku tak terbendung!',
      lose: 'Bagus juga pertahananmu... lain kali aku menang!'
    }
  },
  {
    id: 'stockbot',
    name: 'StockBot Master',
    title: 'Grandmaster AI',
    elo: 2500,
    flag: '🌐',
    avatar: '🤖',
    color: '#a855f7',
    depth: 4,
    blunderRate: 0.0,
    bio: 'Algoritma Minimax Alpha-Beta dengan perhitungan optimal.',
    quotes: {
      start: 'Inisialisasi engine selesai. Menghitung variasi optimal...',
      capture: 'Pertukaran materi terhitung secara matematis.',
      check: 'Raja dalam ancaman. Opsi bertahan terbatas.',
      blunder: 'Evaluasi posisi bergeser secara tidak terduga.',
      win: 'Probabilitas kemenangan mencapai 100%. Checkmate.',
      lose: 'Hasil anomali. Permainan Anda sangat sempurna.'
    }
  }
];

export function evaluateBoard(chess) {
  if (chess.isCheckmate()) {
    return chess.turn() === 'w' ? -100000 : 100000;
  }
  if (chess.isDraw()) {
    return 0;
  }

  let totalEvaluation = 0;
  const board = chess.board();

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = board[r][c];
      if (piece) {
        const val = PIECE_VALUES[piece.type] || 0;
        const table = TABLES[piece.type];
        let pstVal = 0;
        if (table) {
          pstVal = piece.color === 'w' ? table[r][c] : table[7 - r][c];
        }

        const score = val + pstVal;
        if (piece.color === 'w') {
          totalEvaluation += score;
        } else {
          totalEvaluation -= score;
        }
      }
    }
  }

  return totalEvaluation;
}

export function getDisplayEval(score) {
  if (Math.abs(score) > 50000) {
    return score > 0 ? '+M' : '-M';
  }
  const val = (score / 100).toFixed(1);
  return val > 0 ? `+${val}` : `${val}`;
}

function orderMoves(moves) {
  return moves.sort((a, b) => {
    let scoreA = 0;
    let scoreB = 0;

    if (a.captured) {
      scoreA += (PIECE_VALUES[a.captured] || 100) * 10 - (PIECE_VALUES[a.piece] || 100);
    }
    if (a.promotion) {
      scoreA += (PIECE_VALUES[a.promotion] || 900);
    }

    if (b.captured) {
      scoreB += (PIECE_VALUES[b.captured] || 100) * 10 - (PIECE_VALUES[b.piece] || 100);
    }
    if (b.promotion) {
      scoreB += (PIECE_VALUES[b.promotion] || 900);
    }

    return scoreB - scoreA;
  });
}

function minimax(chess, depth, alpha, beta, isMaximizing) {
  if (depth === 0 || chess.isGameOver()) {
    return evaluateBoard(chess);
  }

  const rawMoves = chess.moves({ verbose: true });
  const moves = orderMoves(rawMoves);

  if (isMaximizing) {
    let maxEval = -Infinity;
    for (const move of moves) {
      chess.move(move);
      const evalScore = minimax(chess, depth - 1, alpha, beta, false);
      chess.undo();
      maxEval = Math.max(maxEval, evalScore);
      alpha = Math.max(alpha, evalScore);
      if (beta <= alpha) break;
    }
    return maxEval;
  } else {
    let minEval = Infinity;
    for (const move of moves) {
      chess.move(move);
      const evalScore = minimax(chess, depth - 1, alpha, beta, true);
      chess.undo();
      minEval = Math.min(minEval, evalScore);
      beta = Math.min(beta, evalScore);
      if (beta <= alpha) break;
    }
    return minEval;
  }
}

export async function getBestMove(fen, botId) {
  const bot = BOTS.find((b) => b.id === botId) || BOTS[0];
  const chess = new Chess(fen);
  const moves = chess.moves({ verbose: true });

  if (moves.length === 0) return null;

  const thinkDelay = Math.min(1000, 300 + bot.depth * 150);
  await new Promise((resolve) => setTimeout(resolve, thinkDelay));

  if (Math.random() < bot.blunderRate && moves.length > 1) {
    const randomMove = moves[Math.floor(Math.random() * moves.length)];
    return { move: randomMove, evalScore: 0 };
  }

  const isMaximizing = chess.turn() === 'w';
  let bestMove = null;
  let bestScore = isMaximizing ? -Infinity : Infinity;

  const orderedMoves = orderMoves(moves);

  for (const move of orderedMoves) {
    chess.move(move);
    const score = minimax(chess, bot.depth - 1, -Infinity, Infinity, !isMaximizing);
    chess.undo();

    let bonus = 0;
    if (bot.queenAttackBias && move.piece === 'q') {
      bonus = isMaximizing ? 30 : -30;
    }

    const currentScore = score + bonus;

    if (isMaximizing) {
      if (currentScore > bestScore) {
        bestScore = currentScore;
        bestMove = move;
      }
    } else {
      if (currentScore < bestScore) {
        bestScore = currentScore;
        bestMove = move;
      }
    }
  }

  return { move: bestMove || moves[0], evalScore: bestScore };
}

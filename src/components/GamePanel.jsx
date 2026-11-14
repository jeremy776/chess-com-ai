import React, { useRef, useEffect } from 'react';
import { 
  Flag, 
  Undo2, 
  Lightbulb, 
  Share2, 
  Download, 
  Settings, 
  Compass, 
  Trash2,
  Monitor
} from 'lucide-react';

// Format algebraic notation with Chess figurines (e.g. Nf3 -> ♘f3)
function formatFigurineSan(san, isWhite) {
  if (!san) return '';
  const pieceMapWhite = { N: '♘', B: '♗', R: '♖', Q: '♕', K: '♔' };
  const pieceMapBlack = { N: '♞', B: '♝', R: '♜', Q: '♛', K: '♚' };
  const map = isWhite ? pieceMapWhite : pieceMapBlack;

  const firstChar = san[0];
  if (map[firstChar]) {
    return `${map[firstChar]}${san.slice(1)}`;
  }
  return san;
}

export const GamePanel = ({
  bot,
  botQuote,
  history,
  onResetGame,
  onUndoMove,
  onResign,
  onGetHint,
  hintMove,
  isAiThinking,
  gameOver,
  onOpenBotModal
}) => {
  const historyEndRef = useRef(null);

  useEffect(() => {
    historyEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  // Group moves into pairs (1. e4 c5)
  const movePairs = [];
  for (let i = 0; i < history.length; i += 2) {
    movePairs.push({
      round: Math.floor(i / 2) + 1,
      white: history[i],
      black: history[i + 1] || null
    });
  }

  // Determine current opening name dynamically
  const getOpeningName = () => {
    if (history.length >= 1) {
      const firstWhite = history[0]?.san;
      const firstBlack = history[1]?.san;
      if (firstWhite === 'f3') return 'Barnes Opening';
      if (firstWhite === 'e4' && firstBlack === 'c5') return 'Sicilian Defense';
      if (firstWhite === 'e4' && firstBlack === 'e5') return "King's Pawn Game";
      if (firstWhite === 'd4' && firstBlack === 'd5') return "Queen's Gambit / Closed";
      if (firstWhite === 'd4' && firstBlack === 'Nf6') return 'Indian Defense';
      if (firstWhite === 'e4' && firstBlack === 'e6') return 'French Defense';
    }
    return 'Barnes Opening';
  };

  return (
    <div className="cc-synth-panel">
      {/* Tab Header: 💻 Play Bots */}
      <div className="cc-synth-tab-header">
        <Monitor size={17} className="text-cyan-400" />
        <span className="cc-synth-tab-title">Play Bots</span>
      </div>

      {/* Bot Portrait & White Speech Bubble */}
      <div className="cc-synth-bot-section" onClick={onOpenBotModal} title="Klik untuk ganti bot">
        <div className="cc-synth-bot-avatar-wrap">
          {bot.panelImage ? (
            <div className="cc-synth-panel-bot-img-wrap">
              <img 
                src={bot.panelImage} 
                alt={bot.name} 
                className="cc-synth-panel-bot-img" 
              />
            </div>
          ) : (
            <div className="cc-synth-portrait-frame">
              <span className="cc-synth-avatar-emoji">{bot.avatar || '👨‍✈️'}</span>
              <span className="cc-synth-bot-rating-tag">{bot.elo}</span>
            </div>
          )}
        </div>

        {/* White Comic Speech Bubble */}
        <div className="cc-synth-speech-bubble">
          <div className="cc-bubble-tail" />
          <p className="cc-bubble-text">{botQuote || bot.quotes.start}</p>
        </div>
      </div>

      {/* Opening & Tool Bar Header */}
      <div className="cc-synth-opening-bar">
        <span className="cc-opening-name">{getOpeningName()}</span>
        <div className="cc-opening-tools">
          <Trash2 size={14} className="cc-opening-icon" onClick={onResetGame} title="Hapus papan / Reset" />
          <Compass size={14} className="cc-opening-icon" title="Analisis Pembukaan" />
        </div>
      </div>

      {/* Move History Table */}
      <div className="cc-synth-move-table">
        <div className="cc-synth-move-rows">
          {movePairs.length === 0 ? (
            <div className="cc-synth-empty-moves">
              <span>Lakukan langkah pertamamu!</span>
            </div>
          ) : (
            movePairs.map((pair, index) => {
              const isLastRow = index === movePairs.length - 1;
              return (
                <div key={pair.round} className="cc-synth-move-row">
                  <span className="cc-synth-round-num">{pair.round}.</span>
                  <span className={`cc-synth-san-move ${isLastRow && !pair.black ? 'active-move-box' : ''}`}>
                    {formatFigurineSan(pair.white?.san, true)}
                  </span>
                  <span className={`cc-synth-san-move ${isLastRow && pair.black ? 'active-move-box' : ''}`}>
                    {formatFigurineSan(pair.black?.san, false)}
                  </span>
                </div>
              );
            })
          )}
          <div ref={historyEndRef} />
        </div>
      </div>

      {/* Hint Alert if requested */}
      {hintMove && (
        <div className="cc-synth-hint-banner">
          <Lightbulb size={15} className="text-yellow-300" />
          <span>Saran: <strong>{hintMove.from} ke {hintMove.to}</strong> ({hintMove.san})</span>
        </div>
      )}

      {/* Action Buttons Toolbar: 🏳️ Resign, ↩️ Undo, 💡 Hint */}
      <div className="cc-synth-action-row">
        <button 
          className="cc-synth-tool-btn" 
          onClick={onResign}
          disabled={gameOver || history.length === 0}
          title="Menyerah (Resign)"
        >
          <Flag size={20} />
        </button>

        <button 
          className="cc-synth-tool-btn" 
          onClick={onUndoMove}
          disabled={history.length < 2 || isAiThinking || gameOver}
          title="Undo / Tarik Kembali Langkah"
        >
          <Undo2 size={20} />
        </button>

        <button 
          className="cc-synth-tool-btn" 
          onClick={onGetHint}
          disabled={isAiThinking || gameOver}
          title="Minta Rekomendasi Langkah (Hint)"
        >
          <Lightbulb size={20} />
        </button>
      </div>

      {/* Footer Utility Icons: Download, Settings matching Image 1 */}
      <div className="cc-synth-footer-tools">
        <button className="cc-synth-mini-tool" title="Unduh PGN">
          <Download size={16} />
        </button>
        <button className="cc-synth-mini-tool" onClick={onOpenBotModal} title="Pengaturan & Ganti Bot">
          <Settings size={16} />
        </button>
      </div>
    </div>
  );
};

import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Trophy, Frown, Handshake, RotateCcw, X } from 'lucide-react';

export const GameOverModal = ({ isOpen, onClose, result, reason, onPlayAgain, isPlayerWinner }) => {
  useEffect(() => {
    if (isOpen && isPlayerWinner) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  }, [isOpen, isPlayerWinner]);

  if (!isOpen) return null;

  return (
    <div className="cc-modal-backdrop" onClick={onClose}>
      <div className="cc-gameover-card" onClick={(e) => e.stopPropagation()}>
        <button className="cc-close-btn cc-gameover-close" onClick={onClose}>
          <X size={18} />
        </button>

        <div className="cc-gameover-icon">
          {isPlayerWinner ? (
            <Trophy size={48} className="text-yellow-400" />
          ) : result === 'Remis' ? (
            <Handshake size={48} className="text-blue-400" />
          ) : (
            <Frown size={48} className="text-red-400" />
          )}
        </div>

        <h2 className="cc-gameover-title">
          {isPlayerWinner
            ? 'Selamat, Kamu Menang!'
            : result === 'Remis'
            ? 'Permainan Seri (Remis)'
            : 'Kamu Kalah!'}
        </h2>

        <p className="cc-gameover-desc">{reason}</p>

        <div className="cc-gameover-actions">
          <button className="cc-btn-primary-green" onClick={onPlayAgain}>
            <RotateCcw size={18} />
            <span>Main Lagi</span>
          </button>
        </div>
      </div>
    </div>
  );
};

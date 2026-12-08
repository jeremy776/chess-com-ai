import React, { useState } from 'react';
import { ChessPiece } from './ChessPieces';

export const Chessboard = ({
  chess,
  onMakeMove,
  isFlipped = false,
  lastMove = null,
  hintMove = null,
  disabled = false,
  inCheck = false
}) => {
  const [selectedSquare, setSelectedSquare] = useState(null);
  const [validMoves, setValidMoves] = useState([]);
  const [pendingPromotion, setPendingPromotion] = useState(null);

  const board = chess.board();

  const handleSquareClick = (square, piece) => {
    if (disabled || pendingPromotion) return;

    if (selectedSquare) {
      const isTargetValid = validMoves.some((m) => m.to === square);

      if (isTargetValid) {
        const movingPiece = chess.get(selectedSquare);
        const isPromotion =
          movingPiece?.type === 'p' &&
          ((movingPiece.color === 'w' && square[1] === '8') ||
            (movingPiece.color === 'b' && square[1] === '1'));

        if (isPromotion) {
          setPendingPromotion({ from: selectedSquare, to: square });
          return;
        }

        onMakeMove({ from: selectedSquare, to: square });
        setSelectedSquare(null);
        setValidMoves([]);
        return;
      }
    }

    if (piece && piece.color === chess.turn()) {
      setSelectedSquare(square);
      const moves = chess.moves({ square, verbose: true });
      setValidMoves(moves);
    } else {
      setSelectedSquare(null);
      setValidMoves([]);
    }
  };

  const handleDragStart = (e, square, piece) => {
    if (disabled || pendingPromotion || !piece || piece.color !== chess.turn()) {
      e.preventDefault();
      return;
    }
    e.dataTransfer.setData('text/plain', square);
    setSelectedSquare(square);
    const moves = chess.moves({ square, verbose: true });
    setValidMoves(moves);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, targetSquare) => {
    e.preventDefault();
    if (disabled || pendingPromotion) return;

    const fromSquare = e.dataTransfer.getData('text/plain');
    if (!fromSquare || fromSquare === targetSquare) return;

    const isTargetValid = validMoves.some((m) => m.from === fromSquare && m.to === targetSquare);
    if (!isTargetValid) return;

    const movingPiece = chess.get(fromSquare);
    const isPromotion =
      movingPiece?.type === 'p' &&
      ((movingPiece.color === 'w' && targetSquare[1] === '8') ||
        (movingPiece.color === 'b' && targetSquare[1] === '1'));

    if (isPromotion) {
      setPendingPromotion({ from: fromSquare, to: targetSquare });
      return;
    }

    onMakeMove({ from: fromSquare, to: targetSquare });
    setSelectedSquare(null);
    setValidMoves([]);
  };

  const handlePromotionChoice = (promotionPiece) => {
    if (pendingPromotion) {
      onMakeMove({
        from: pendingPromotion.from,
        to: pendingPromotion.to,
        promotion: promotionPiece
      });
      setPendingPromotion(null);
      setSelectedSquare(null);
      setValidMoves([]);
    }
  };

  const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
  const ranks = ['8', '7', '6', '5', '4', '3', '2', '1'];

  const displayFiles = isFlipped ? [...files].reverse() : files;
  const displayRanks = isFlipped ? [...ranks].reverse() : ranks;

  return (
    <div className="cc-synth-board-container">
      <div 
        className="cc-synth-board"
        style={{ backgroundImage: `url('/assets/chess-theme/board.png')`, backgroundSize: 'cover' }}
      >
        {displayRanks.map((rank, rIdx) =>
          displayFiles.map((file, fIdx) => {
            const square = `${file}${rank}`;
            const fileNum = file.charCodeAt(0) - 97;
            const rankNum = 8 - parseInt(rank, 10);
            const piece = board[rankNum][fileNum];

            const isLight = (fileNum + rankNum) % 2 === 0;
            const isSelected = selectedSquare === square;
            const isLastMove = lastMove?.from === square || lastMove?.to === square;
            const isLegalDestination = validMoves.some((m) => m.to === square);
            const isCaptureDestination = isLegalDestination && piece;
            const isKingInCheck =
              inCheck && piece?.type === 'k' && piece?.color === chess.turn();

            return (
              <div
                key={square}
                className={`cc-synth-square ${
                  isSelected ? 'square-teal-selected' : ''
                } ${isLastMove ? 'square-cyan-highlight' : ''} ${
                  isKingInCheck ? 'square-check-glow' : ''
                } ${hintMove?.from === square ? 'square-ai-hint-from' : ''} ${
                  hintMove?.to === square ? 'square-ai-hint-to' : ''
                }`}
                onClick={() => handleSquareClick(square, piece)}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, square)}
              >
                {/* Coordinates */}
                {fIdx === 0 && (
                  <span 
                    className="cc-synth-coord coord-rank"
                    style={{ color: isLight ? '#486688' : '#faede4' }}
                  >
                    {rank}
                  </span>
                )}
                {rIdx === 7 && (
                  <span 
                    className="cc-synth-coord coord-file"
                    style={{ color: isLight ? '#486688' : '#faede4' }}
                  >
                    {file}
                  </span>
                )}

                {/* Move Hints */}
                {isLegalDestination && !isCaptureDestination && (
                  <div className="cc-synth-move-dot" />
                )}
                {isCaptureDestination && (
                  <div className="cc-synth-capture-ring" />
                )}

                {/* Piece */}
                {piece && (
                  <div
                    className="cc-synth-piece-wrap"
                    draggable={!disabled && piece.color === chess.turn()}
                    onDragStart={(e) => handleDragStart(e, square, piece)}
                  >
                    <ChessPiece piece={piece.type} color={piece.color} size="88%" />
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Promotion Modal */}
      {pendingPromotion && (
        <div className="cc-promotion-overlay">
          <div className="cc-promotion-card">
            <span className="cc-promotion-title">Promosikan Pion</span>
            <div className="cc-promotion-list">
              {['q', 'r', 'b', 'n'].map((p) => (
                <button
                  key={p}
                  className="cc-promotion-option"
                  onClick={() => handlePromotionChoice(p)}
                >
                  <ChessPiece piece={p} color={chess.turn()} size="50px" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

import React from 'react';

// Official Chess.com Piece Images matching the screenshot
export const ChessPiece = ({ piece, color, size = '100%' }) => {
  if (!piece) return null;
  const c = color.toLowerCase();
  const p = piece.toLowerCase();
  const src = `/assets/chess-theme/${c}${p}.png`;

  return (
    <img
      src={src}
      alt={`${c === 'w' ? 'White' : 'Black'} ${p}`}
      style={{
        width: size,
        height: size,
        objectFit: 'contain',
        pointerEvents: 'none',
        userSelect: 'none'
      }}
      draggable={false}
    />
  );
};

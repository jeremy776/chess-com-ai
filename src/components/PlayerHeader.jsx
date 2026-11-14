import React from 'react';
import { Settings } from 'lucide-react';
import { ChessPiece } from './ChessPieces';

export const PlayerHeader = ({
  name,
  rating,
  flag = '',
  avatar,
  avatarImage,
  isBot = false,
  isThinking = false,
  capturedPieces = [],
  materialDiff = 0,
  speechQuote = '',
  color = 'w',
  onOpenBotModal = null
}) => {
  return (
    <div className={`cc-player-header ${isBot ? 'cc-bot-header' : 'cc-user-header'}`}>
      <div className="cc-player-main-info">
        <div 
          className={`cc-avatar-container ${isBot && onOpenBotModal ? 'clickable' : ''}`}
          onClick={isBot && onOpenBotModal ? onOpenBotModal : undefined}
          title={isBot ? "Klik untuk ganti bot" : ""}
        >
          {isBot ? (
            <div className="cc-bot-portrait">
              {avatarImage ? (
                <img src={avatarImage} alt={name} className="cc-portrait-img" />
              ) : (
                <span className="cc-portrait-emoji">{avatar || '👨‍✈️'}</span>
              )}
            </div>
          ) : (
            <div className="cc-user-portrait">
              {avatarImage ? (
                <img src={avatarImage} alt={name} className="cc-portrait-img" />
              ) : (
                <span className="cc-guest-fallback">♟️</span>
              )}
            </div>
          )}
          {isThinking && <div className="cc-thinking-dot-pulse" />}
        </div>

        <div className="cc-player-text">
          <div className="cc-player-name-line">
            <span className="cc-player-name">{name}</span>
            {rating && <span className="cc-player-rating">({rating})</span>}
            {flag && (
              flag.length === 2 ? (
                <img 
                  src={`/assets/flags/${flag.toLowerCase()}.png`} 
                  alt={flag} 
                  className="cc-flag-img" 
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
              ) : (
                <span className="cc-player-flag">{flag}</span>
              )
            )}
          </div>

          {/* Captured Pieces row */}
          <div className="cc-captured-row">
            {capturedPieces.map((p, idx) => (
              <span key={idx} className="cc-captured-mini">
                <ChessPiece piece={p} color={color === 'w' ? 'b' : 'w'} size="15px" />
              </span>
            ))}
            {materialDiff > 0 && (
              <span className="cc-material-lead">+{materialDiff}</span>
            )}
          </div>
        </div>
      </div>

      {/* Right controls or Gear */}
      {isBot ? (
        <button 
          className="cc-header-gear-btn" 
          onClick={onOpenBotModal}
          title="Pengaturan Bot"
        >
          <Settings size={16} />
        </button>
      ) : null}
    </div>
  );
};

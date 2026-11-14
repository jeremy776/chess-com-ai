import React from 'react';
import { BOTS } from '../ai/chessEngine';
import { X, Check } from 'lucide-react';

export const BotSelectorModal = ({ isOpen, onClose, selectedBotId, onSelectBot }) => {
  if (!isOpen) return null;

  return (
    <div className="cc-modal-backdrop" onClick={onClose}>
      <div className="cc-bot-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cc-bot-modal-header">
          <h3>Pilih Lawan Bot (Chess.com Style)</h3>
          <button className="cc-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="cc-bot-modal-grid">
          {BOTS.map((bot) => {
            const isSelected = bot.id === selectedBotId;
            return (
              <div
                key={bot.id}
                className={`cc-bot-select-card ${isSelected ? 'selected' : ''}`}
                onClick={() => {
                  onSelectBot(bot.id);
                  onClose();
                }}
              >
                <div className="cc-bot-select-avatar" style={{ backgroundColor: `${bot.color}20` }}>
                  {bot.avatarImage ? (
                    <img 
                      src={bot.avatarImage} 
                      alt={bot.name} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px' }} 
                    />
                  ) : (
                    <span>{bot.avatar}</span>
                  )}
                </div>

                <div className="cc-bot-select-content">
                  <div className="cc-bot-select-header">
                    <span className="cc-bot-select-name">{bot.name}</span>
                    <span 
                      className="cc-bot-select-elo"
                      style={{ backgroundColor: `${bot.color}25`, color: bot.color }}
                    >
                      {bot.elo} ELO
                    </span>
                  </div>
                  <span className="cc-bot-select-role">{bot.title}</span>
                  <p className="cc-bot-select-bio">{bot.bio}</p>
                </div>

                {isSelected && (
                  <div className="cc-bot-check-badge">
                    <Check size={16} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

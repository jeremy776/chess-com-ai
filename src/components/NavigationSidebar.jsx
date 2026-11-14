import React from 'react';
import {
  Search,
  HelpCircle,
  Globe
} from 'lucide-react';

export const NavigationSidebar = () => {
  return (
    <aside className="cc-nav-sidebar">
      {/* Brand Header */}
      <div className="cc-brand">
        <svg viewBox="0 0 32 32" width="28" height="28" className="cc-logo-pawn">
          <path
            d="M 16,4 C 13.8,4 12,5.8 12,8 C 12,9 12.3,9.8 12.8,10.5 C 10.8,12 9.5,14.3 9.5,17 C 9.5,19.2 10.5,21.2 12.1,22.5 C 8.8,24 5,28 5,31 L 27,31 C 27,28 23.2,24 19.9,22.5 C 21.5,21.2 22.5,19.2 22.5,17 C 22.5,14.3 21.2,12 19.2,10.5 C 19.7,9.8 20,9 20,8 C 20,5.8 18.2,4 16,4 z"
            fill="#81b64c"
          />
        </svg>
        <div className="cc-brand-text">
          <span className="cc-brand-chess">Chess</span>
          <span className="cc-brand-com">.com</span>
        </div>
      </div>

      {/* Main Nav Items */}
      <nav className="cc-nav-list">
        <button className="cc-nav-item active">
          <span className="cc-menu-emoji">♟️</span>
          <span className="cc-nav-label">Play</span>
        </button>

        <button className="cc-nav-item">
          <span className="cc-menu-emoji">🧩</span>
          <span className="cc-nav-label">Puzzles</span>
        </button>

        <button className="cc-nav-item">
          <span className="cc-menu-emoji">🎓</span>
          <span className="cc-nav-label">Learn</span>
        </button>

        <button className="cc-nav-item">
          <span className="cc-menu-emoji">🏋️</span>
          <span className="cc-nav-label">Train</span>
        </button>

        <button className="cc-nav-item">
          <span className="cc-menu-emoji">👓</span>
          <span className="cc-nav-label">Watch</span>
        </button>

        <button className="cc-nav-item">
          <span className="cc-menu-emoji">👥</span>
          <span className="cc-nav-label">Community</span>
        </button>

        <button className="cc-nav-item">
          <span className="cc-menu-emoji">•••</span>
          <span className="cc-nav-label">Other</span>
        </button>
      </nav>

      {/* Bottom Section */}
      <div className="cc-nav-footer">
        <button className="cc-search-btn">
          <Search size={14} />
          <span>Search</span>
        </button>

        <div className="cc-guest-footer-area">
          <button className="cc-sub-link-btn">
            <HelpCircle size={13} />
            <span>Help & Support</span>
          </button>
          <button className="cc-sub-link-btn">
            <Globe size={13} />
            <span>English</span>
          </button>
        </div>
      </div>
    </aside>
  );
};

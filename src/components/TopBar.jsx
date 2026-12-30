import React from 'react';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  SearchIcon,
  CloseIcon,
} from './Icons.jsx';
import './TopBar.css';

export default function TopBar({
  activeView,
  canGoBack,
  canGoForward,
  onGoBack,
  onGoForward,
  searchQuery,
  onSearchChange,
  scrolled,
  accentColor,
}) {
  return (
    <header
      className={`topbar ${scrolled ? 'scrolled' : ''}`}
      style={{
        backgroundColor: scrolled ? accentColor : 'transparent',
      }}
    >
      <div className="topbar-left">
        <div className="history-controls">
          <button
            className="history-btn"
            onClick={onGoBack}
            disabled={!canGoBack}
            aria-label="Go back"
          >
            <ChevronLeftIcon />
          </button>
          <button
            className="history-btn"
            onClick={onGoForward}
            disabled={!canGoForward}
            aria-label="Go forward"
          >
            <ChevronRightIcon />
          </button>
        </div>

        {activeView === 'search' && (
          <div className="topbar-search">
            <SearchIcon size={18} />
            <input
              type="text"
              placeholder="What do you want to play?"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              autoFocus
            />
            {searchQuery && (
              <button
                className="clear-search"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
              >
                <CloseIcon />
              </button>
            )}
          </div>
        )}
      </div>

      <div className="topbar-right">
        <button className="premium-btn">Explore Premium</button>
        <div className="user-avatar" title="Profile">
          U
        </div>
      </div>
    </header>
  );
}

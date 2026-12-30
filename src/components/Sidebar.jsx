import React, { useState } from 'react';
import {
  SpotifyLogo,
  HomeIcon,
  SearchIcon,
  LibraryIcon,
  PlusIcon,
} from './Icons.jsx';
import './Sidebar.css';

export default function Sidebar({
  playlists,
  activeView,
  selectedPlaylistId,
  activePlaylistId,
  isPlaying,
  collapsed,
  onToggleCollapse,
  onNavigate,
  onCreatePlaylist,
}) {
  const [filter, setFilter] = useState('all');

  const filteredPlaylists = playlists.filter((pl) => {
    if (filter === 'liked') return pl.id === 'liked';
    return true;
  });

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-card nav-card">
        <div
          className="brand-row"
          onClick={() => onNavigate('home')}
          title="Spotify"
        >
          <SpotifyLogo size={28} />
          {!collapsed && <span className="brand-text">Spotify</span>}
        </div>

        <button
          className={`nav-item ${activeView === 'home' ? 'active' : ''}`}
          onClick={() => onNavigate('home')}
          title="Home"
        >
          <HomeIcon active={activeView === 'home'} />
          {!collapsed && <span>Home</span>}
        </button>

        <button
          className={`nav-item ${activeView === 'search' ? 'active' : ''}`}
          onClick={() => onNavigate('search')}
          title="Search"
        >
          <SearchIcon size={24} />
          {!collapsed && <span>Search</span>}
        </button>
      </div>

      <div className="sidebar-card library-card">
        <div className="library-header">
          <button
            className="library-toggle"
            onClick={onToggleCollapse}
            title={collapsed ? 'Expand Your Library' : 'Collapse Your Library'}
          >
            <LibraryIcon />
            {!collapsed && <span>Your Library</span>}
          </button>

          {!collapsed && (
            <button
              className="icon-circle-btn"
              onClick={onCreatePlaylist}
              title="Create playlist"
            >
              <PlusIcon />
            </button>
          )}
        </div>

        {!collapsed && (
          <div className="library-chips">
            <button
              className={`chip ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              Playlists
            </button>
            <button
              className={`chip ${filter === 'liked' ? 'active' : ''}`}
              onClick={() => setFilter(filter === 'liked' ? 'all' : 'liked')}
            >
              Liked
            </button>
          </div>
        )}

        <div className="library-list">
          {filteredPlaylists.map((pl) => {
            const isSelected =
              activeView === 'playlist' && selectedPlaylistId === pl.id;
            const isCurrentlyPlaying =
              activePlaylistId === pl.id && isPlaying;

            return (
              <button
                key={pl.id}
                className={`library-item ${isSelected ? 'selected' : ''}`}
                onClick={() => onNavigate('playlist', pl.id)}
                title={pl.name}
              >
                <img src={pl.cover} alt={pl.name} className="library-thumb" />
                {!collapsed && (
                  <>
                    <div className="library-meta">
                      <span
                        className={`library-name ${
                          isCurrentlyPlaying ? 'playing-text' : ''
                        }`}
                      >
                        {pl.name}
                      </span>
                      <span className="library-sub">
                        Playlist • {pl.trackIds.length} songs
                      </span>
                    </div>
                    {isCurrentlyPlaying && (
                      <div className="eq-bars" aria-label="Playing">
                        <span />
                        <span />
                        <span />
                      </div>
                    )}
                  </>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}

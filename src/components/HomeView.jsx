import React, { useState } from 'react';
import { PlayIcon, PauseIcon } from './Icons.jsx';
import './HomeView.css';

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
};

export default function HomeView({
  playlists,
  activePlaylistId,
  isPlaying,
  onSelectPlaylist,
  onPlayPlaylist,
}) {
  const [hoverColor, setHoverColor] = useState('#1f3a52');
  const [tab, setTab] = useState('all');

  const quickPicks = playlists.slice(0, 6);
  const madeForYou = playlists.filter((p) => !p.isSystem);
  const jumpBackIn = [...madeForYou].reverse();

  return (
    <div
      className="home-view"
      style={{
        background: `linear-gradient(180deg, ${hoverColor} 0%, #121212 320px)`,
      }}
    >
      <div className="home-filter-bar">
        {['all', 'music', 'playlists'].map((item) => (
          <button
            key={item}
            className={`home-pill ${tab === item ? 'active' : ''}`}
            onClick={() => setTab(item)}
          >
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </button>
        ))}
      </div>

      <h1 className="home-greeting">{getGreeting()}</h1>

      <section className="quick-grid">
        {quickPicks.map((pl) => {
          const playingThis = activePlaylistId === pl.id && isPlaying;
          return (
            <div
              key={pl.id}
              className="quick-card"
              onMouseEnter={() => setHoverColor(pl.accentColor)}
              onClick={() => onSelectPlaylist(pl.id)}
            >
              <img src={pl.cover} alt={pl.name} className="quick-cover" />
              <span className="quick-title">{pl.name}</span>
              <button
                className={`green-play-fab ${playingThis ? 'visible' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onPlayPlaylist(pl);
                }}
                aria-label={`Play ${pl.name}`}
              >
                {playingThis ? <PauseIcon size={20} /> : <PlayIcon size={20} />}
              </button>
            </div>
          );
        })}
      </section>

      <section className="shelf">
        <div className="shelf-header">
          <h2>Made For You</h2>
          <span className="shelf-link">Show all</span>
        </div>
        <div className="card-grid">
          {madeForYou.map((pl) => {
            const playingThis = activePlaylistId === pl.id && isPlaying;
            return (
              <div
                key={pl.id}
                className="media-card"
                onClick={() => onSelectPlaylist(pl.id)}
              >
                <div className="media-cover-wrap">
                  <img src={pl.cover} alt={pl.name} className="media-cover" />
                  <button
                    className={`green-play-fab card-fab ${
                      playingThis ? 'visible' : ''
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onPlayPlaylist(pl);
                    }}
                    aria-label={`Play ${pl.name}`}
                  >
                    {playingThis ? (
                      <PauseIcon size={20} />
                    ) : (
                      <PlayIcon size={20} />
                    )}
                  </button>
                </div>
                <h3 className="media-title">{pl.name}</h3>
                <p className="media-desc">{pl.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="shelf">
        <div className="shelf-header">
          <h2>Jump Back In</h2>
          <span className="shelf-link">Show all</span>
        </div>
        <div className="card-grid">
          {jumpBackIn.map((pl) => {
            const playingThis = activePlaylistId === pl.id && isPlaying;
            return (
              <div
                key={`jump-${pl.id}`}
                className="media-card"
                onClick={() => onSelectPlaylist(pl.id)}
              >
                <div className="media-cover-wrap">
                  <img src={pl.cover} alt={pl.name} className="media-cover" />
                  <button
                    className={`green-play-fab card-fab ${
                      playingThis ? 'visible' : ''
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onPlayPlaylist(pl);
                    }}
                    aria-label={`Play ${pl.name}`}
                  >
                    {playingThis ? (
                      <PauseIcon size={20} />
                    ) : (
                      <PlayIcon size={20} />
                    )}
                  </button>
                </div>
                <h3 className="media-title">{pl.name}</h3>
                <p className="media-desc">{pl.description}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

import React from 'react';
import { BROWSE_CATEGORIES, formatTime } from '../data/mockData.js';
import { PlayIcon, PauseIcon, HeartIcon } from './Icons.jsx';
import './SearchView.css';

export default function SearchView({
  query,
  onQueryChange,
  tracks,
  playlists,
  currentTrack,
  isPlaying,
  likedIds,
  onPlayTrack,
  onToggleLike,
  onSelectPlaylist,
}) {
  const q = query.trim().toLowerCase();

  const matchedTracks = q
    ? tracks.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.artist.toLowerCase().includes(q) ||
          t.album.toLowerCase().includes(q) ||
          t.genre.toLowerCase().includes(q)
      )
    : [];

  const matchedPlaylists = q
    ? playlists.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      )
    : [];

  const topResult = matchedTracks[0];

  if (!q) {
    return (
      <div className="search-view">
        <h2 className="search-heading">Browse all</h2>
        <div className="browse-grid">
          {BROWSE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              className="browse-tile"
              style={{ backgroundColor: cat.color }}
              onClick={() => onQueryChange(cat.title)}
            >
              <span className="browse-title">{cat.title}</span>
              <div className="browse-accent-card" />
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="search-view">
      {matchedTracks.length === 0 && matchedPlaylists.length === 0 ? (
        <div className="empty-search">
          <h2>No results found for "{query}"</h2>
          <p>Check your spelling or try searching by artist, track, or genre.</p>
        </div>
      ) : (
        <>
          {topResult && (
            <div className="search-results-top">
              <div className="top-result-col">
                <h2 className="search-heading">Top result</h2>
                <div
                  className="top-result-card"
                  onClick={() => onPlayTrack(topResult, matchedTracks)}
                >
                  <img
                    src={topResult.cover}
                    alt={topResult.title}
                    className="top-result-img"
                  />
                  <h3>{topResult.title}</h3>
                  <div className="top-result-meta">
                    <span className="pill-tag">Song</span>
                    <span>• {topResult.artist}</span>
                  </div>
                  <button
                    className="green-play-fab top-result-fab"
                    aria-label="Play top result"
                  >
                    {currentTrack?.id === topResult.id && isPlaying ? (
                      <PauseIcon size={22} />
                    ) : (
                      <PlayIcon size={22} />
                    )}
                  </button>
                </div>
              </div>

              <div className="songs-col">
                <h2 className="search-heading">Songs</h2>
                <div className="search-song-list">
                  {matchedTracks.slice(0, 4).map((track) => {
                    const active = currentTrack?.id === track.id;
                    const liked = likedIds.includes(track.id);
                    return (
                      <div
                        key={track.id}
                        className={`search-song-row ${active ? 'active' : ''}`}
                        onClick={() => onPlayTrack(track, matchedTracks)}
                      >
                        <img
                          src={track.cover}
                          alt={track.title}
                          className="search-song-thumb"
                        />
                        <div className="search-song-info">
                          <span className="search-song-title">
                            {track.title}
                          </span>
                          <span className="search-song-artist">
                            {track.artist}
                          </span>
                        </div>
                        <button
                          className="row-like-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleLike(track.id);
                          }}
                          aria-label="Toggle like"
                        >
                          <HeartIcon filled={liked} size={16} />
                        </button>
                        <span className="search-song-dur">
                          {formatTime(track.duration)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {matchedPlaylists.length > 0 && (
            <section className="shelf">
              <div className="shelf-header">
                <h2>Playlists</h2>
              </div>
              <div className="card-grid">
                {matchedPlaylists.map((pl) => (
                  <div
                    key={pl.id}
                    className="media-card"
                    onClick={() => onSelectPlaylist(pl.id)}
                  >
                    <div className="media-cover-wrap">
                      <img src={pl.cover} alt={pl.name} className="media-cover" />
                    </div>
                    <h3 className="media-title">{pl.name}</h3>
                    <p className="media-desc">{pl.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}

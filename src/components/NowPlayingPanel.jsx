import React from 'react';
import { CloseIcon, HeartIcon } from './Icons.jsx';
import './NowPlayingPanel.css';

export default function NowPlayingPanel({
  track,
  playlistName,
  queue,
  isLiked,
  onToggleLike,
  onPlayTrack,
  onClose,
}) {
  const currentIdx = queue.findIndex((t) => t.id === track.id);
  const nextTrack =
    queue.length > 1 ? queue[(currentIdx + 1) % queue.length] : null;

  return (
    <aside className="now-playing-panel">
      <div className="np-header">
        <span className="np-playlist">{playlistName}</span>
        <button
          className="icon-circle-btn"
          onClick={onClose}
          aria-label="Close Now Playing view"
        >
          <CloseIcon />
        </button>
      </div>

      <div className="np-scroll">
        <img src={track.cover} alt={track.title} className="np-cover" />

        <div className="np-track-row">
          <div className="np-track-info">
            <h2 className="np-title">{track.title}</h2>
            <p className="np-artist">{track.artist}</p>
          </div>
          <button
            className="np-like-btn"
            onClick={onToggleLike}
            aria-label="Toggle like"
          >
            <HeartIcon filled={isLiked} size={20} />
          </button>
        </div>

        <div className="np-card">
          <h4>About the track</h4>
          <p className="np-about-meta">
            Album: <strong>{track.album}</strong>
          </p>
          <p className="np-about-meta">
            Genre: <strong>{track.genre}</strong> • {track.bpm} BPM
          </p>
        </div>

        {nextTrack && (
          <div className="np-card">
            <div className="np-queue-head">
              <h4>Next in queue</h4>
            </div>
            <button
              className="np-next-row"
              onClick={() => onPlayTrack(nextTrack)}
            >
              <img
                src={nextTrack.cover}
                alt={nextTrack.title}
                className="np-next-cover"
              />
              <div className="np-next-info">
                <span className="np-next-title">{nextTrack.title}</span>
                <span className="np-next-artist">{nextTrack.artist}</span>
              </div>
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}

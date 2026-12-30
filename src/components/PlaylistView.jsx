import React from 'react';
import { formatTime } from '../data/mockData.js';
import {
  PlayIcon,
  PauseIcon,
  HeartIcon,
  ClockIcon,
} from './Icons.jsx';
import './PlaylistView.css';

export default function PlaylistView({
  playlist,
  tracks,
  currentTrack,
  isPlaying,
  activePlaylistId,
  likedIds,
  onPlayTrack,
  onPlayPlaylist,
  onTogglePlayPause,
  onToggleLike,
}) {
  const isThisPlaylistPlaying =
    activePlaylistId === playlist.id && isPlaying;

  const totalSeconds = tracks.reduce((sum, t) => sum + t.duration, 0);
  const totalMins = Math.floor(totalSeconds / 60);

  return (
    <div className="playlist-view">
      <div
        className="playlist-hero"
        style={{
          background: `linear-gradient(180deg, ${playlist.accentColor} 0%, rgba(18,18,18,0.65) 100%)`,
        }}
      >
        <img
          src={playlist.cover}
          alt={playlist.name}
          className="playlist-hero-cover"
        />
        <div className="playlist-hero-meta">
          <span className="playlist-type">Playlist</span>
          <h1 className="playlist-title">{playlist.name}</h1>
          <p className="playlist-desc">{playlist.description}</p>
          <div className="playlist-stats">
            <strong>{playlist.creator}</strong>
            <span>• {tracks.length} songs,</span>
            <span className="muted">about {totalMins} min</span>
          </div>
        </div>
      </div>

      <div
        className="playlist-body"
        style={{
          background: `linear-gradient(180deg, ${playlist.accentColor}44 0%, #121212 180px)`,
        }}
      >
        <div className="playlist-actions">
          <button
            className="hero-play-btn"
            onClick={onPlayPlaylist}
            aria-label={isThisPlaylistPlaying ? 'Pause playlist' : 'Play playlist'}
          >
            {isThisPlaylistPlaying ? (
              <PauseIcon size={26} />
            ) : (
              <PlayIcon size={26} />
            )}
          </button>
        </div>

        <div className="track-table">
          <div className="track-table-head">
            <span>#</span>
            <span>Title</span>
            <span className="col-album">Album</span>
            <span className="col-like" />
            <span className="col-time">
              <ClockIcon />
            </span>
          </div>

          {tracks.length === 0 ? (
            <div className="empty-playlist">
              No songs in this playlist yet. Click the heart on any track to add it.
            </div>
          ) : (
            tracks.map((track, idx) => {
              const isCurrent = currentTrack?.id === track.id;
              const isTrackPlaying = isCurrent && isPlaying;
              const isLiked = likedIds.includes(track.id);

              return (
                <div
                  key={track.id}
                  className={`track-row ${isCurrent ? 'current' : ''}`}
                  onDoubleClick={() => onPlayTrack(track, tracks)}
                >
                  <div className="track-index-cell">
                    {isTrackPlaying ? (
                      <div className="eq-bars default-num">
                        <span />
                        <span />
                        <span />
                      </div>
                    ) : (
                      <span className="default-num">{idx + 1}</span>
                    )}

                    <button
                      className="row-play-trigger"
                      onClick={() =>
                        isCurrent
                          ? onTogglePlayPause()
                          : onPlayTrack(track, tracks)
                      }
                      aria-label={isTrackPlaying ? 'Pause' : 'Play'}
                    >
                      {isTrackPlaying ? (
                        <PauseIcon size={15} />
                      ) : (
                        <PlayIcon size={15} />
                      )}
                    </button>
                  </div>

                  <div className="track-title-cell">
                    <img
                      src={track.cover}
                      alt={track.title}
                      className="track-row-cover"
                    />
                    <div className="track-text">
                      <span className="track-name">{track.title}</span>
                      <span className="track-artist">{track.artist}</span>
                    </div>
                  </div>

                  <span className="col-album track-album">{track.album}</span>

                  <button
                    className={`col-like track-like-btn ${
                      isLiked ? 'liked' : ''
                    }`}
                    onClick={() => onToggleLike(track.id)}
                    aria-label="Save to Liked Songs"
                  >
                    <HeartIcon filled={isLiked} size={16} />
                  </button>

                  <span className="col-time track-duration">
                    {formatTime(track.duration)}
                  </span>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

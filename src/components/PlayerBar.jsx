import React from 'react';
import { formatTime } from '../data/mockData.js';
import {
  PlayIcon,
  PauseIcon,
  PrevIcon,
  NextIcon,
  ShuffleIcon,
  RepeatIcon,
  HeartIcon,
  VolumeIcon,
  NowPlayingIcon,
} from './Icons.jsx';
import './PlayerBar.css';

export default function PlayerBar({
  track,
  isPlaying,
  currentTime,
  volume,
  isMuted,
  isShuffle,
  repeatMode,
  isLiked,
  showNowPlaying,
  onTogglePlay,
  onNext,
  onPrev,
  onSeek,
  onVolumeChange,
  onToggleMute,
  onToggleShuffle,
  onToggleRepeat,
  onToggleLike,
  onToggleNowPlaying,
}) {
  const duration = track?.duration || 0;
  const progressPercent = duration ? (currentTime / duration) * 100 : 0;
  const volPercent = isMuted ? 0 : volume * 100;

  return (
    <footer className="player-bar">
      {/* Left: Current Track */}
      <div className="player-left">
        {track && (
          <>
            <img src={track.cover} alt={track.title} className="player-thumb" />
            <div className="player-track-info">
              <span className="player-title">{track.title}</span>
              <span className="player-artist">{track.artist}</span>
            </div>
            <button
              className="player-icon-btn"
              onClick={onToggleLike}
              aria-label="Save to Liked Songs"
            >
              <HeartIcon filled={isLiked} size={17} />
            </button>
          </>
        )}
      </div>

      {/* Center: Playback Controls & Progress */}
      <div className="player-center">
        <div className="transport-buttons">
          <button
            className={`player-icon-btn ${isShuffle ? 'active-green' : ''}`}
            onClick={onToggleShuffle}
            title="Shuffle"
          >
            <ShuffleIcon />
          </button>

          <button className="player-icon-btn" onClick={onPrev} title="Previous">
            <PrevIcon />
          </button>

          <button
            className="play-circle-btn"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <PauseIcon size={18} /> : <PlayIcon size={18} />}
          </button>

          <button className="player-icon-btn" onClick={onNext} title="Next">
            <NextIcon />
          </button>

          <button
            className={`player-icon-btn repeat-btn ${
              repeatMode !== 'off' ? 'active-green' : ''
            }`}
            onClick={onToggleRepeat}
            title={`Repeat: ${repeatMode}`}
          >
            <RepeatIcon />
            {repeatMode === 'one' && <span className="repeat-one-badge">1</span>}
          </button>
        </div>

        <div className="progress-row">
          <span className="time-label">{formatTime(currentTime)}</span>
          <div className="range-wrap">
            <input
              type="range"
              min="0"
              max={duration || 100}
              value={currentTime}
              onChange={(e) => onSeek(Number(e.target.value))}
              className="spotify-slider"
              style={{ '--fill': `${progressPercent}%` }}
              aria-label="Seek track"
            />
          </div>
          <span className="time-label">{formatTime(duration)}</span>
        </div>
      </div>

      {/* Right: Now Playing Toggle & Volume */}
      <div className="player-right">
        <button
          className={`player-icon-btn ${showNowPlaying ? 'active-green' : ''}`}
          onClick={onToggleNowPlaying}
          title="Now Playing View"
        >
          <NowPlayingIcon />
        </button>

        <button
          className="player-icon-btn"
          onClick={onToggleMute}
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          <VolumeIcon muted={isMuted || volume === 0} />
        </button>

        <div className="volume-wrap">
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={isMuted ? 0 : volume}
            onChange={(e) => onVolumeChange(Number(e.target.value))}
            className="spotify-slider"
            style={{ '--fill': `${volPercent}%` }}
            aria-label="Volume"
          />
        </div>
      </div>
    </footer>
  );
}

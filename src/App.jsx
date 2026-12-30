import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { TRACKS, INITIAL_PLAYLISTS } from './data/mockData.js';
import { audioEngine } from './utils/audioEngine.js';
import Sidebar from './components/Sidebar.jsx';
import TopBar from './components/TopBar.jsx';
import HomeView from './components/HomeView.jsx';
import SearchView from './components/SearchView.jsx';
import PlaylistView from './components/PlaylistView.jsx';
import NowPlayingPanel from './components/NowPlayingPanel.jsx';
import PlayerBar from './components/PlayerBar.jsx';
import './App.css';

export default function App() {
  const [playlists, setPlaylists] = useState(INITIAL_PLAYLISTS);
  const [likedIds, setLikedIds] = useState(['t1', 't2', 't4', 't5']);

  // Navigation history stack for Back / Forward arrows
  const [history, setHistory] = useState([{ view: 'home', playlistId: null }]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showNowPlaying, setShowNowPlaying] = useState(true);
  const [scrollTop, setScrollTop] = useState(0);

  // Playback state
  const [currentTrack, setCurrentTrack] = useState(TRACKS[0]);
  const [activePlaylistId, setActivePlaylistId] = useState('p1');
  const [queue, setQueue] = useState(TRACKS);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(0.75);
  const [isMuted, setIsMuted] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);
  const [repeatMode, setRepeatMode] = useState('off'); // 'off' | 'all' | 'one'

  const mainScrollRef = useRef(null);
  const currentNav = history[historyIndex];

  // Keep Liked Songs playlist synced with likedIds
  const resolvedPlaylists = useMemo(
    () =>
      playlists.map((pl) =>
        pl.id === 'liked' ? { ...pl, trackIds: likedIds } : pl
      ),
    [playlists, likedIds]
  );

  const navigate = useCallback(
    (view, playlistId = null) => {
      const next = { view, playlistId };
      if (
        currentNav.view === next.view &&
        currentNav.playlistId === next.playlistId
      ) {
        return;
      }
      const trimmed = history.slice(0, historyIndex + 1);
      setHistory([...trimmed, next]);
      setHistoryIndex(trimmed.length);
      if (mainScrollRef.current) {
        mainScrollRef.current.scrollTop = 0;
      }
    },
    [currentNav, history, historyIndex]
  );

  const goBack = () => {
    if (historyIndex > 0) setHistoryIndex((idx) => idx - 1);
  };

  const goForward = () => {
    if (historyIndex < history.length - 1) setHistoryIndex((idx) => idx + 1);
  };

  const getPlaylistTracks = useCallback((playlist) => {
    if (!playlist) return [];
    return playlist.trackIds
      .map((id) => TRACKS.find((t) => t.id === id))
      .filter(Boolean);
  }, []);

  const playTrack = useCallback((track, trackList = TRACKS, playlistId = null) => {
    if (!track) return;
    setQueue(trackList.length ? trackList : TRACKS);
    if (playlistId) setActivePlaylistId(playlistId);
    setCurrentTrack(track);
    setCurrentTime(0);
    setIsPlaying(true);
    audioEngine.play(track, 0);
  }, []);

  const togglePlayPause = useCallback(() => {
    if (!currentTrack) return;
    setIsPlaying((prev) => {
      if (prev) {
        audioEngine.stop();
        return false;
      }
      audioEngine.play(currentTrack, currentTime);
      return true;
    });
  }, [currentTrack, currentTime]);

  const handleNext = useCallback(() => {
    if (!queue.length || !currentTrack) return;
    if (repeatMode === 'one') {
      setCurrentTime(0);
      if (isPlaying) audioEngine.play(currentTrack, 0);
      return;
    }

    const idx = queue.findIndex((t) => t.id === currentTrack.id);
    let nextTrack;

    if (isShuffle && queue.length > 1) {
      const pool = queue.filter((t) => t.id !== currentTrack.id);
      nextTrack = pool[Math.floor(Math.random() * pool.length)];
    } else if (idx < queue.length - 1) {
      nextTrack = queue[idx + 1];
    } else if (repeatMode === 'all') {
      nextTrack = queue[0];
    } else {
      setIsPlaying(false);
      audioEngine.stop();
      return;
    }

    setCurrentTrack(nextTrack);
    setCurrentTime(0);
    setIsPlaying(true);
    audioEngine.play(nextTrack, 0);
  }, [queue, currentTrack, isShuffle, repeatMode, isPlaying]);

  const handlePrev = useCallback(() => {
    if (!queue.length || !currentTrack) return;
    if (currentTime > 3) {
      setCurrentTime(0);
      audioEngine.seek(0);
      return;
    }
    const idx = queue.findIndex((t) => t.id === currentTrack.id);
    const prevIdx = idx > 0 ? idx - 1 : queue.length - 1;
    const prevTrack = queue[prevIdx];
    setCurrentTrack(prevTrack);
    setCurrentTime(0);
    setIsPlaying(true);
    audioEngine.play(prevTrack, 0);
  }, [queue, currentTrack, currentTime]);

  const handleSeek = (newSeconds) => {
    setCurrentTime(newSeconds);
    audioEngine.seek(newSeconds);
  };

  const handleVolumeChange = (val) => {
    setVolume(val);
    setIsMuted(val === 0);
    audioEngine.setVolume(val, val === 0);
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    audioEngine.setVolume(volume, nextMuted);
  };

  const toggleRepeat = () => {
    setRepeatMode((prev) =>
      prev === 'off' ? 'all' : prev === 'all' ? 'one' : 'off'
    );
  };

  const toggleLike = (trackId) => {
    setLikedIds((prev) =>
      prev.includes(trackId)
        ? prev.filter((id) => id !== trackId)
        : [trackId, ...prev]
    );
  };

  const handleCreatePlaylist = () => {
    const count = playlists.filter((p) => !p.isSystem).length + 1;
    const newPlaylist = {
      id: `custom-${Date.now()}`,
      name: `My Playlist #${count}`,
      description: 'Custom mix created in your library.',
      creator: 'You',
      accentColor: '#1f4e5f',
      cover: INITIAL_PLAYLISTS[1].cover,
      trackIds: ['t3', 't1', 't5'],
    };
    setPlaylists((prev) => [...prev, newPlaylist]);
    navigate('playlist', newPlaylist.id);
  };

  const handlePlayPlaylist = (playlist) => {
    const tracks = getPlaylistTracks(playlist);
    if (!tracks.length) return;
    if (activePlaylistId === playlist.id && isPlaying) {
      togglePlayPause();
    } else if (activePlaylistId === playlist.id && !isPlaying) {
      togglePlayPause();
    } else {
      playTrack(tracks[0], tracks, playlist.id);
    }
  };

  // Playback progress timer
  useEffect(() => {
    if (!isPlaying || !currentTrack) return;
    const timer = setInterval(() => {
      setCurrentTime((prev) => {
        if (prev + 1 >= currentTrack.duration) {
          handleNext();
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isPlaying, currentTrack, handleNext]);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => audioEngine.stop();
  }, []);

  const selectedPlaylist = resolvedPlaylists.find(
    (p) => p.id === currentNav.playlistId
  );

  const activePlaylist = resolvedPlaylists.find(
    (p) => p.id === activePlaylistId
  );

  return (
    <div className="spotify-app">
      <div className="spotify-workspace">
        <Sidebar
          playlists={resolvedPlaylists}
          activeView={currentNav.view}
          selectedPlaylistId={currentNav.playlistId}
          activePlaylistId={activePlaylistId}
          isPlaying={isPlaying}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
          onNavigate={navigate}
          onCreatePlaylist={handleCreatePlaylist}
        />

        <main className="main-panel">
          <TopBar
            activeView={currentNav.view}
            canGoBack={historyIndex > 0}
            canGoForward={historyIndex < history.length - 1}
            onGoBack={goBack}
            onGoForward={goForward}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            scrolled={scrollTop > 40}
            accentColor={
              currentNav.view === 'playlist' && selectedPlaylist
                ? selectedPlaylist.accentColor
                : '#121212'
            }
          />

          <div
            className="main-scroll"
            ref={mainScrollRef}
            onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
          >
            {currentNav.view === 'home' && (
              <HomeView
                playlists={resolvedPlaylists}
                activePlaylistId={activePlaylistId}
                isPlaying={isPlaying}
                onSelectPlaylist={(id) => navigate('playlist', id)}
                onPlayPlaylist={handlePlayPlaylist}
              />
            )}

            {currentNav.view === 'search' && (
              <SearchView
                query={searchQuery}
                onQueryChange={setSearchQuery}
                tracks={TRACKS}
                playlists={resolvedPlaylists}
                currentTrack={currentTrack}
                isPlaying={isPlaying}
                likedIds={likedIds}
                onPlayTrack={playTrack}
                onToggleLike={toggleLike}
                onSelectPlaylist={(id) => navigate('playlist', id)}
              />
            )}

            {currentNav.view === 'playlist' && selectedPlaylist && (
              <PlaylistView
                playlist={selectedPlaylist}
                tracks={getPlaylistTracks(selectedPlaylist)}
                currentTrack={currentTrack}
                isPlaying={isPlaying}
                activePlaylistId={activePlaylistId}
                likedIds={likedIds}
                onPlayTrack={(track, list) =>
                  playTrack(track, list, selectedPlaylist.id)
                }
                onPlayPlaylist={() => handlePlayPlaylist(selectedPlaylist)}
                onTogglePlayPause={togglePlayPause}
                onToggleLike={toggleLike}
              />
            )}
          </div>
        </main>

        {showNowPlaying && currentTrack && (
          <NowPlayingPanel
            track={currentTrack}
            playlistName={activePlaylist?.name || 'Now Playing'}
            queue={queue}
            isLiked={likedIds.includes(currentTrack.id)}
            onToggleLike={() => toggleLike(currentTrack.id)}
            onPlayTrack={(track) => playTrack(track, queue, activePlaylistId)}
            onClose={() => setShowNowPlaying(false)}
          />
        )}
      </div>

      <PlayerBar
        track={currentTrack}
        isPlaying={isPlaying}
        currentTime={currentTime}
        volume={volume}
        isMuted={isMuted}
        isShuffle={isShuffle}
        repeatMode={repeatMode}
        isLiked={currentTrack ? likedIds.includes(currentTrack.id) : false}
        showNowPlaying={showNowPlaying}
        onTogglePlay={togglePlayPause}
        onNext={handleNext}
        onPrev={handlePrev}
        onSeek={handleSeek}
        onVolumeChange={handleVolumeChange}
        onToggleMute={toggleMute}
        onToggleShuffle={() => setIsShuffle((s) => !s)}
        onToggleRepeat={toggleRepeat}
        onToggleLike={() => currentTrack && toggleLike(currentTrack.id)}
        onToggleNowPlaying={() => setShowNowPlaying((v) => !v)}
      />
    </div>
  );
}

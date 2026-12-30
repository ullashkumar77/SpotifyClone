const createCover = (c1, c2, title, accent = '#ffffff') => {
  const safeTitle = title.replace(/&/g, '&amp;').slice(0, 14);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${c1}" />
          <stop offset="100%" stop-color="${c2}" />
        </linearGradient>
      </defs>
      <rect width="300" height="300" fill="url(#g)" />
      <circle cx="240" cy="60" r="95" fill="${accent}" fill-opacity="0.14" />
      <circle cx="55" cy="245" r="70" fill="#000000" fill-opacity="0.18" />
      <text x="24" y="262" fill="#ffffff" font-family="Arial, sans-serif" font-weight="800" font-size="28" letter-spacing="-0.5">
        ${safeTitle}
      </text>
    </svg>
  `;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

export const TRACKS = [
  {
    id: 't1',
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    album: 'After Hours',
    genre: 'Synthwave',
    duration: 200,
    cover: createCover('#b91c1c', '#18181b', 'AFTER HOURS', '#f97316'),
    bpm: 120,
    chordFreqs: [261.63, 329.63, 392.0, 493.88],
    audioUrl: null,
  },
  {
    id: 't2',
    title: 'Kesariya',
    artist: 'Arijit Singh, Pritam',
    album: 'Brahmastra',
    genre: 'Bollywood',
    duration: 268,
    cover: createCover('#ea580c', '#7c2d12', 'KESARIYA', '#fde047'),
    bpm: 94,
    chordFreqs: [293.66, 369.99, 440.0, 554.37],
    audioUrl: null,
  },
  {
    id: 't3',
    title: 'Midnight Code',
    artist: 'Lo-Fi Collective',
    album: 'Deep Focus Sessions',
    genre: 'Lo-Fi',
    duration: 184,
    cover: createCover('#312e81', '#0f172a', 'DEEP FOCUS', '#38bdf8'),
    bpm: 78,
    chordFreqs: [220.0, 261.63, 329.63, 392.0],
    audioUrl: null,
  },
  {
    id: 't4',
    title: 'Pasoori',
    artist: 'Ali Sethi, Shae Gill',
    album: 'Coke Studio Season 14',
    genre: 'Indie',
    duration: 224,
    cover: createCover('#be123c', '#4c0519', 'PASOORI', '#fb7185'),
    bpm: 102,
    chordFreqs: [246.94, 311.13, 369.99, 466.16],
    audioUrl: null,
  },
  {
    id: 't5',
    title: 'Levitating',
    artist: 'Dua Lipa',
    album: 'Future Nostalgia',
    genre: 'Pop',
    duration: 203,
    cover: createCover('#7e22ce', '#1e1b4b', 'NOSTALGIA', '#f472b6'),
    bpm: 103,
    chordFreqs: [277.18, 329.63, 415.3, 493.88],
    audioUrl: null,
  },
  {
    id: 't6',
    title: 'Starboy',
    artist: 'The Weeknd, Daft Punk',
    album: 'Starboy',
    genre: 'Pop',
    duration: 230,
    cover: createCover('#dc2626', '#1e3a8a', 'STARBOY', '#facc15'),
    bpm: 93,
    chordFreqs: [220.0, 277.18, 329.63, 440.0],
    audioUrl: null,
  },
  {
    id: 't7',
    title: 'Tum Hi Ho',
    artist: 'Arijit Singh',
    album: 'Aashiqui 2',
    genre: 'Bollywood',
    duration: 262,
    cover: createCover('#0369a1', '#0f172a', 'AASHIQUI 2', '#7dd3fc'),
    bpm: 84,
    chordFreqs: [233.08, 293.66, 349.23, 466.16],
    audioUrl: null,
  },
  {
    id: 't8',
    title: 'Instant Crush',
    artist: 'Daft Punk, Julian Casablancas',
    album: 'Random Access Memories',
    genre: 'Electronic',
    duration: 337,
    cover: createCover('#3f3f46', '#09090b', 'RAM', '#e4e4e7'),
    bpm: 110,
    chordFreqs: [261.63, 311.13, 392.0, 466.16],
    audioUrl: null,
  },
  {
    id: 't9',
    title: 'Heat Waves',
    artist: 'Glass Animals',
    album: 'Dreamland',
    genre: 'Indie',
    duration: 238,
    cover: createCover('#c026d3', '#3b0764', 'DREAMLAND', '#22d3ee'),
    bpm: 81,
    chordFreqs: [246.94, 293.66, 369.99, 440.0],
    audioUrl: null,
  },
  {
    id: 't10',
    title: 'Rain on Terminal',
    artist: 'Chai & Beats',
    album: 'Late Night Commits',
    genre: 'Lo-Fi',
    duration: 192,
    cover: createCover('#065f46', '#022c22', 'TERMINAL', '#34d399'),
    bpm: 74,
    chordFreqs: [196.0, 246.94, 293.66, 369.99],
    audioUrl: null,
  },
  {
    id: 't11',
    title: 'Believer',
    artist: 'Imagine Dragons',
    album: 'Evolve',
    genre: 'Rock',
    duration: 204,
    cover: createCover('#0f766e', '#111827', 'EVOLVE', '#fbbf24'),
    bpm: 125,
    chordFreqs: [233.08, 277.18, 349.23, 415.3],
    audioUrl: null,
  },
  {
    id: 't12',
    title: 'Kun Faya Kun',
    artist: 'A.R. Rahman, Javed Ali, Mohit Chauhan',
    album: 'Rockstar',
    genre: 'Bollywood',
    duration: 470,
    cover: createCover('#92400e', '#1c1917', 'ROCKSTAR', '#fcd34d'),
    bpm: 88,
    chordFreqs: [261.63, 329.63, 392.0, 523.25],
    audioUrl: null,
  },
];

export const INITIAL_PLAYLISTS = [
  {
    id: 'liked',
    name: 'Liked Songs',
    description: 'All the tracks you have saved with a heart.',
    creator: 'You',
    accentColor: '#5038a0',
    cover: createCover('#450af5', '#c4efd9', 'LIKED', '#ffffff'),
    isSystem: true,
    trackIds: ['t1', 't2', 't4', 't5'],
  },
  {
    id: 'p1',
    name: 'Daily Mix 1',
    description: 'The Weeknd, Dua Lipa, Daft Punk and more made for you.',
    creator: 'Spotify',
    accentColor: '#1e3264',
    cover: createCover('#1db954', '#191414', 'DAILY MIX 1', '#ffffff'),
    trackIds: ['t1', 't5', 't6', 't8', 't9'],
  },
  {
    id: 'p2',
    name: 'Midnight Coding',
    description: 'Warm lo-fi beats and ambient synth to keep you in flow.',
    creator: 'Spotify',
    accentColor: '#1e3a5f',
    cover: createCover('#0f172a', '#0ea5e9', 'CODE FLOW', '#38bdf8'),
    trackIds: ['t3', 't10', 't8', 't9'],
  },
  {
    id: 'p3',
    name: 'Bollywood Unplugged',
    description: 'Soulful vocals from Arijit Singh, A.R. Rahman, and Coke Studio.',
    creator: 'Spotify',
    accentColor: '#9a3412',
    cover: createCover('#ea580c', '#431407', 'UNPLUGGED', '#fde047'),
    trackIds: ['t2', 't4', 't7', 't12'],
  },
  {
    id: 'p4',
    name: 'Top Hits Global',
    description: 'The biggest tracks streaming around the world right now.',
    creator: 'Spotify',
    accentColor: '#991b1b',
    cover: createCover('#dc2626', '#450a0a', 'TOP HITS', '#fca5a5'),
    trackIds: ['t1', 't5', 't6', 't9', 't11'],
  },
  {
    id: 'p5',
    name: 'Synthwave Drive',
    description: 'Neon-lit nights, retro basslines, and electronic grooves.',
    creator: 'Spotify',
    accentColor: '#6b21a8',
    cover: createCover('#9333ea', '#09090b', 'SYNTHWAVE', '#f472b6'),
    trackIds: ['t1', 't6', 't8', 't3'],
  },
  {
    id: 'p6',
    name: 'Energy Boost',
    description: 'High-tempo anthems to power through workouts and deadlines.',
    creator: 'Spotify',
    accentColor: '#0f766e',
    cover: createCover('#14b8a6', '#042f2e', 'ENERGY', '#fef08a'),
    trackIds: ['t11', 't5', 't1', 't4'],
  },
];

export const BROWSE_CATEGORIES = [
  { id: 'c1', title: 'Pop', color: '#dc148c' },
  { id: 'c2', title: 'Bollywood', color: '#e8115b' },
  { id: 'c3', title: 'Lo-Fi', color: '#1e3264' },
  { id: 'c4', title: 'Indie', color: '#e91429' },
  { id: 'c5', title: 'Electronic', color: '#0d73ec' },
  { id: 'c6', title: 'Synthwave', color: '#8d67ab' },
  { id: 'c7', title: 'Rock', color: '#e13300' },
  { id: 'c8', title: 'Focus', color: '#503750' },
  { id: 'c9', title: 'Workout', color: '#777777' },
  { id: 'c10', title: 'Chill', color: '#148a08' },
  { id: 'c11', title: 'Podcasts', color: '#006450' },
  { id: 'c12', title: 'Hip-Hop', color: '#bc5900' },
];

export const formatTime = (seconds) => {
  if (!seconds || Number.isNaN(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
};

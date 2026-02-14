const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 5000;
const SECRET_KEY = 'spotify-clone-secret-key-2024';

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Dummy users database
const users = [
  { id: 1, email: 'user@spotify.com', password: 'password123', name: 'Demo User' },
  { id: 2, email: 'test@test.com', password: 'test123', name: 'Test User' }
];

// Sample songs database
const songs = [
  {
    id: 1,
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    album: 'After Hours',
    duration: 200,
    coverUrl: 'https://i.scdn.co/image/ab67616d0000b2738863bc11d2aa12b54f5aeb36',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
  },
  {
    id: 2,
    title: 'Shape of You',
    artist: 'Ed Sheeran',
    album: 'Divide',
    duration: 233,
    coverUrl: 'https://i.scdn.co/image/ab67616d0000b273ba5db46f4b838ef6027e6f96',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'
  },
  {
    id: 3,
    title: 'Levitating',
    artist: 'Dua Lipa',
    album: 'Future Nostalgia',
    duration: 203,
    coverUrl: 'https://i.scdn.co/image/ab67616d0000b273d5b3278ddbf5f69a4c73f618',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'
  },
  {
    id: 4,
    title: 'Watermelon Sugar',
    artist: 'Harry Styles',
    album: 'Fine Line',
    duration: 174,
    coverUrl: 'https://i.scdn.co/image/ab67616d0000b2737fcead687e99583072cc217b',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3'
  },
  {
    id: 5,
    title: 'Save Your Tears',
    artist: 'The Weeknd',
    album: 'After Hours',
    duration: 215,
    coverUrl: 'https://i.scdn.co/image/ab67616d0000b2738863bc11d2aa12b54f5aeb36',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3'
  },
  {
    id: 6,
    title: 'Good 4 U',
    artist: 'Olivia Rodrigo',
    album: 'SOUR',
    duration: 178,
    coverUrl: 'https://i.scdn.co/image/ab67616d0000b273a91c10fe9472d9bd89802e5a',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3'
  },
  {
    id: 7,
    title: 'Peaches',
    artist: 'Justin Bieber',
    album: 'Justice',
    duration: 198,
    coverUrl: 'https://i.scdn.co/image/ab67616d0000b2730e58a0f8308c1ad403d105e7',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3'
  },
  {
    id: 8,
    title: 'Montero',
    artist: 'Lil Nas X',
    album: 'MONTERO',
    duration: 137,
    coverUrl: 'https://i.scdn.co/image/ab67616d0000b273be82673b5f79d9658ec0a9fd',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3'
  }
];

// Sample playlists
const playlists = [
  {
    id: 1,
    name: 'Today\'s Top Hits',
    description: 'The hottest tracks right now',
    coverUrl: 'https://i.scdn.co/image/ab67706f00000002c8b444df094279e70008c2ff',
    songs: [1, 2, 3, 4]
  },
  {
    id: 2,
    name: 'Chill Vibes',
    description: 'Relax and unwind',
    coverUrl: 'https://i.scdn.co/image/ab67706f00000002e4eadd417a05b2546a866934',
    songs: [5, 6, 7, 8]
  }
];

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// Routes

// Login endpoint
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, name: user.name },
    SECRET_KEY,
    { expiresIn: '24h' }
  );

  res.json({
    token,
    user: {
      id: user.id,
      email: user.email,
      name: user.name
    }
  });
});

// Get all songs
app.get('/api/songs', authenticateToken, (req, res) => {
  res.json(songs);
});

// Get single song
app.get('/api/songs/:id', authenticateToken, (req, res) => {
  const song = songs.find(s => s.id === parseInt(req.params.id));
  if (!song) {
    return res.status(404).json({ error: 'Song not found' });
  }
  res.json(song);
});

// Get all playlists
app.get('/api/playlists', authenticateToken, (req, res) => {
  res.json(playlists);
});

// Get playlist with songs
app.get('/api/playlists/:id', authenticateToken, (req, res) => {
  const playlist = playlists.find(p => p.id === parseInt(req.params.id));
  if (!playlist) {
    return res.status(404).json({ error: 'Playlist not found' });
  }

  const playlistSongs = songs.filter(s => playlist.songs.includes(s.id));
  
  res.json({
    ...playlist,
    songs: playlistSongs
  });
});

// Verify token endpoint
app.get('/api/verify', authenticateToken, (req, res) => {
  res.json({ valid: true, user: req.user });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Spotify Clone Backend is running' });
});

app.listen(PORT, () => {
  console.log(`🎵 Spotify Clone Backend running on http://localhost:${PORT}`);
  console.log('\n📝 Demo Credentials:');
  console.log('   Email: user@spotify.com');
  console.log('   Password: password123');
  console.log('\n   OR');
  console.log('\n   Email: test@test.com');
  console.log('   Password: test123\n');
});

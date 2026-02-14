# 🎵 Spotify Clone Web Application

A full-stack Spotify clone with authentication, music playback, and a modern UI built with React and Node.js/Express.

![Spotify Clone](https://img.shields.io/badge/React-18.2.0-blue) ![Node.js](https://img.shields.io/badge/Node.js-Express-green) ![Status](https://img.shields.io/badge/Status-Complete-success)

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Running the Application](#running-the-application)
- [Demo Credentials](#demo-credentials)
- [Project Structure](#project-structure)
- [API Endpoints](#api-endpoints)
- [Screenshots](#screenshots)
- [Features Implemented](#features-implemented)
- [Bonus Features](#bonus-features)

## ✨ Features

### Mandatory Features ✅
- **Login Page** - Spotify-like login UI with authentication
- **Dashboard** - Complete Spotify-style dashboard with sidebar navigation
- **Music Player** with:
  - ▶️ Play song
  - ⏸️ Pause song
  - ⏯️ Resume song
  - 🎵 Display currently playing song
  - 🎮 Visible player controls on dashboard
- **Backend Integration** - RESTful API with JWT authentication
- **Song Management** - Browse and play from song library

### Bonus Features 🌟
- **Seek Bar** - Full audio scrubbing functionality
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Session Handling** - JWT token-based authentication with auto-logout
- **Volume Control** - Adjustable volume with mute/unmute
- **Next/Previous** - Navigate between songs
- **Visual Feedback** - Playing animation indicator
- **Playlists** - Display curated playlists
- **Modern UI/UX** - Smooth animations and transitions

## 🛠 Tech Stack

### Frontend
- **React** 18.2.0 - UI library
- **React Router** 6.20.0 - Client-side routing
- **Axios** - HTTP client for API calls
- **CSS3** - Custom styling with animations

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **JSON Web Token (JWT)** - Authentication
- **CORS** - Cross-origin resource sharing
- **Body Parser** - Request parsing

## 📦 Prerequisites

Before running this project, make sure you have:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (v6 or higher) - Comes with Node.js
- A modern web browser (Chrome, Firefox, Safari, Edge)

## 🚀 Installation & Setup

### 1. Clone or Download the Repository

```bash
# If using Git
git clone <repository-url>
cd spotify-clone

# Or extract the ZIP file
unzip spotify-clone.zip
cd spotify-clone
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# The backend will run on http://localhost:5000
```

### 3. Frontend Setup

```bash
# Open a new terminal window
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# The frontend will run on http://localhost:3000
```

## 🎮 Running the Application

### Option 1: Run Both Servers Separately (Recommended)

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

### Option 2: Using npm scripts

From the root directory, you can create scripts to run both:

**In backend directory:**
```bash
npm start
# Backend runs on http://localhost:5000
```

**In frontend directory:**
```bash
npm start
# Frontend automatically opens at http://localhost:3000
```

### Expected Output

**Backend Console:**
```
🎵 Spotify Clone Backend running on http://localhost:5000

📝 Demo Credentials:
   Email: user@spotify.com
   Password: password123

   OR

   Email: test@test.com
   Password: test123
```

**Frontend:**
- Automatically opens in your browser at `http://localhost:3000`
- Shows the login page

## 🔑 Demo Credentials

Use these credentials to log in:

**Account 1:**
- Email: `user@spotify.com`
- Password: `password123`

**Account 2:**
- Email: `test@test.com`
- Password: `test123`

Or click the **"Fill Demo Credentials"** button on the login page!

## 📁 Project Structure

```
spotify-clone/
├── backend/
│   ├── server.js           # Express server with API routes
│   ├── package.json        # Backend dependencies
│   └── node_modules/
│
├── frontend/
│   ├── public/
│   │   └── index.html      # HTML template
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── Sidebar.js
│   │   │   ├── Sidebar.css
│   │   │   ├── Player.js
│   │   │   ├── Player.css
│   │   │   ├── SongList.js
│   │   │   └── SongList.css
│   │   ├── pages/          # Page components
│   │   │   ├── Login.js
│   │   │   ├── Login.css
│   │   │   ├── Dashboard.js
│   │   │   └── Dashboard.css
│   │   ├── services/       # API services
│   │   │   └── api.js
│   │   ├── utils/          # Utility functions
│   │   │   └── helpers.js
│   │   ├── App.js          # Main app component
│   │   ├── App.css
│   │   ├── index.js        # Entry point
│   │   └── index.css
│   ├── package.json        # Frontend dependencies
│   └── node_modules/
│
└── README.md               # This file
```

## 🌐 API Endpoints

### Authentication
- `POST /api/login` - User login with email & password
- `GET /api/verify` - Verify JWT token validity

### Songs
- `GET /api/songs` - Get all songs (requires authentication)
- `GET /api/songs/:id` - Get specific song by ID

### Playlists
- `GET /api/playlists` - Get all playlists
- `GET /api/playlists/:id` - Get playlist with songs

### Health Check
- `GET /api/health` - Check if backend is running

## 📸 Screenshots

### Login Page
- Modern Spotify-style login interface
- Animated background with gradient effects
- Demo credentials button for easy testing
- Social login buttons (UI only)

### Dashboard
- **Sidebar Navigation:**
  - Home, Search, Library links
  - Create Playlist option
  - Playlist list
  - Logout button

- **Main Content:**
  - Song list with album art
  - Sortable columns (Track, Title, Album, Duration)
  - Playing indicator animation
  - Hover effects on rows
  - Playlist cards grid

- **Bottom Player:**
  - Album art and song info
  - Play/Pause/Next/Previous controls
  - Progress bar with seek functionality
  - Time display (current/total)
  - Volume control
  - Additional controls (shuffle, repeat, etc.)

## ✅ Features Implemented

### Core Requirements
- [x] **Login Page** - Complete with Spotify UI design
- [x] **Authentication** - JWT-based backend authentication
- [x] **Dashboard** - Full Spotify-style interface
- [x] **Sidebar** - Home, Search, Library navigation
- [x] **Song List** - Display all available songs
- [x] **Music Player** - Complete playback functionality
- [x] **Play/Pause/Resume** - All controls working
- [x] **Currently Playing Display** - Song info in player
- [x] **Backend API** - RESTful endpoints with Express

### Bonus Features
- [x] **Seek Bar** - Click to jump to any position
- [x] **Progress Tracking** - Real-time progress display
- [x] **Volume Control** - Adjustable with visual feedback
- [x] **Next/Previous Songs** - Navigate through playlist
- [x] **Responsive Design** - Mobile, tablet, desktop support
- [x] **Session Management** - Auto-logout on token expiry
- [x] **Visual Indicators** - Animated playing state
- [x] **Playlist Display** - Grid layout with covers
- [x] **Smooth Animations** - CSS transitions throughout
- [x] **Like Button** - Heart icon (UI ready)
- [x] **Queue View** - Button available (UI ready)
- [x] **Professional UI** - Matches Spotify design language

## 🎨 Design Highlights

- **Color Scheme:** Spotify's signature black, white, and green (#1ed760)
- **Typography:** Clean, modern sans-serif fonts
- **Animations:** Smooth transitions and micro-interactions
- **Accessibility:** Proper contrast ratios and hover states
- **Icons:** Custom SVG icons matching Spotify's style
- **Layout:** Grid-based responsive design

## 🐛 Troubleshooting

### Backend won't start
```bash
# Make sure port 5000 is free
# On macOS/Linux:
lsof -ti:5000 | xargs kill -9

# On Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Frontend won't start
```bash
# Clear npm cache and reinstall
cd frontend
rm -rf node_modules package-lock.json
npm install
npm start
```

### CORS Errors
- Make sure backend is running on port 5000
- Check that CORS is enabled in `server.js`
- Verify API_BASE_URL in `frontend/src/services/api.js`

### Audio not playing
- Check browser console for errors
- Ensure audio URLs are accessible
- Try different audio files if needed
- Check browser autoplay policies

## 🔮 Future Enhancements

Potential improvements for the future:
- User registration functionality
- Real playlist creation and management
- Search functionality
- Personal music library upload
- Collaborative playlists
- Social features (follow users, share songs)
- Dark/Light theme toggle
- Lyrics display
- Queue management
- Download songs feature
- Advanced audio equalizer

## 📝 Notes

- This is a demonstration project for educational purposes
- Audio files are from SoundHelix (free Creative Commons music)
- Album artwork URLs are examples and may require updates
- Session tokens expire after 24 hours
- All features work offline once loaded

## 👨‍💻 Developer

Created as a Spotify clone assignment demonstrating:
- Full-stack development skills
- React component architecture
- RESTful API design
- Authentication & authorization
- Modern UI/UX implementation
- Responsive web design

## 📄 License

This project is for educational purposes. Spotify and its logo are trademarks of Spotify AB.

---

**Enjoy the music! 🎵**

For any questions or issues, please check the troubleshooting section or review the code comments.

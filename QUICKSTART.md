# 🚀 Quick Start Guide

## Setup in 3 Steps

### Step 1: Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 2: Install Frontend Dependencies
```bash
cd frontend
npm install
```

### Step 3: Run the Application

**Terminal 1 (Backend):**
```bash
cd backend
npm start
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm start
```

## Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Demo Login

**Quick Login:**
- Email: `user@spotify.com`
- Password: `password123`

Or click "Fill Demo Credentials" on the login page!

## What You Can Do

✅ Login with demo credentials
✅ Browse song library
✅ Click any song to play
✅ Use play/pause/next/previous controls
✅ Adjust volume
✅ Seek through songs
✅ View playlists
✅ See currently playing song info

## Troubleshooting

### Port 5000 already in use?
```bash
# Kill the process using port 5000
# macOS/Linux:
lsof -ti:5000 | xargs kill -9

# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Dependencies not installing?
```bash
# Clear cache and retry
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Frontend not connecting to backend?
- Ensure backend is running on port 5000
- Check browser console for errors
- Verify CORS is enabled in backend

---

**That's it! You're ready to rock! 🎸**

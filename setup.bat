@echo off
REM Spotify Clone Setup Script for Windows
REM This script automates the installation process

echo.
echo 🎵 Spotify Clone - Automated Setup
echo ==================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    echo    Download from: https://nodejs.org/
    pause
    exit /b 1
)

node --version
npm --version
echo.

REM Backend Setup
echo 📦 Installing Backend Dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo ❌ Backend installation failed
    pause
    exit /b 1
)
echo ✅ Backend dependencies installed successfully
cd ..
echo.

REM Frontend Setup
echo 📦 Installing Frontend Dependencies...
cd frontend
call npm install
if %errorlevel% neq 0 (
    echo ❌ Frontend installation failed
    pause
    exit /b 1
)
echo ✅ Frontend dependencies installed successfully
cd ..
echo.

echo ✅ Setup Complete!
echo.
echo 🚀 To start the application:
echo.
echo Terminal 1 (Backend):
echo   cd backend
echo   npm start
echo.
echo Terminal 2 (Frontend):
echo   cd frontend
echo   npm start
echo.
echo 📝 Demo Credentials:
echo   Email: user@spotify.com
echo   Password: password123
echo.
echo 🌐 Access:
echo   Frontend: http://localhost:3000
echo   Backend: http://localhost:5000
echo.
echo Happy coding! 🎸
echo.
pause

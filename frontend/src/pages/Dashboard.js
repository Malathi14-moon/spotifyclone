import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Player from '../components/Player';
import SongList from '../components/SongList';
import { songsAPI, playlistsAPI } from '../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [songs, setSongs] = useState([]);
  const [playlists, setPlaylists] = useState([]);
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('spotify_token');
    const userData = localStorage.getItem('spotify_user');

    if (!token) {
      navigate('/');
      return;
    }

    if (userData) {
      setUser(JSON.parse(userData));
    }

    fetchData();
  }, [navigate]);

  const fetchData = async () => {
    try {
      const [songsData, playlistsData] = await Promise.all([
        songsAPI.getAll(),
        playlistsAPI.getAll(),
      ]);
      setSongs(songsData);
      setPlaylists(playlistsData);
    } catch (error) {
      console.error('Error fetching data:', error);
      if (error.response?.status === 401 || error.response?.status === 403) {
        localStorage.removeItem('spotify_token');
        localStorage.removeItem('spotify_user');
        navigate('/');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSongSelect = (song) => {
    if (currentSong?.id === song.id && isPlaying) {
      setIsPlaying(false);
    } else {
      setCurrentSong(song);
      setIsPlaying(true);
    }
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    if (!currentSong || songs.length === 0) return;
    const currentIndex = songs.findIndex(s => s.id === currentSong.id);
    const nextIndex = (currentIndex + 1) % songs.length;
    setCurrentSong(songs[nextIndex]);
    setIsPlaying(true);
  };

  const handlePrevious = () => {
    if (!currentSong || songs.length === 0) return;
    const currentIndex = songs.findIndex(s => s.id === currentSong.id);
    const prevIndex = currentIndex === 0 ? songs.length - 1 : currentIndex - 1;
    setCurrentSong(songs[prevIndex]);
    setIsPlaying(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('spotify_token');
    localStorage.removeItem('spotify_user');
    navigate('/');
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Loading your music...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <Sidebar playlists={playlists} user={user} onLogout={handleLogout} />
      
      <div className="dashboard-main">
        <div className="dashboard-header">
          <div className="header-navigation">
            <button className="nav-button">
              <svg viewBox="0 0 24 24" width="24" height="24">
                <path fill="currentColor" d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
              </svg>
            </button>
            <button className="nav-button">
              <svg viewBox="0 0 24 24" width="24" height="24">
                <path fill="currentColor" d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
              </svg>
            </button>
          </div>
          
          <div className="header-user">
            <button className="user-profile">
              <div className="user-avatar">
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <span>{user?.name || 'User'}</span>
              <svg viewBox="0 0 24 24" width="16" height="16">
                <path fill="currentColor" d="M7 10l5 5 5-5z"/>
              </svg>
            </button>
          </div>
        </div>

        <div className="dashboard-content">
          <div className="content-header">
            <h1>Your Library</h1>
            <p>Your favorite songs and playlists</p>
          </div>

          <SongList 
            songs={songs}
            currentSong={currentSong}
            isPlaying={isPlaying}
            onSongSelect={handleSongSelect}
          />

          {playlists.length > 0 && (
            <div className="playlists-section">
              <h2>Your Playlists</h2>
              <div className="playlists-grid">
                {playlists.map(playlist => (
                  <div key={playlist.id} className="playlist-card">
                    <div className="playlist-cover">
                      <img src={playlist.coverUrl} alt={playlist.name} />
                      <button className="play-overlay">
                        <svg viewBox="0 0 24 24" width="24" height="24">
                          <path fill="currentColor" d="M8 5v14l11-7z"/>
                        </svg>
                      </button>
                    </div>
                    <h3>{playlist.name}</h3>
                    <p>{playlist.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <Player
        currentSong={currentSong}
        isPlaying={isPlaying}
        onPlayPause={handlePlayPause}
        onNext={handleNext}
        onPrevious={handlePrevious}
      />
    </div>
  );
};

export default Dashboard;

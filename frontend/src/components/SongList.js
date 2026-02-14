import React from 'react';
import { formatDuration } from '../utils/helpers';
import './SongList.css';

const SongList = ({ songs, currentSong, isPlaying, onSongSelect }) => {
  return (
    <div className="song-list">
      <div className="song-list-header">
        <div className="header-cell number">#</div>
        <div className="header-cell title">TITLE</div>
        <div className="header-cell album">ALBUM</div>
        <div className="header-cell duration">
          <svg viewBox="0 0 24 24" width="16" height="16">
            <path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
          </svg>
        </div>
      </div>

      <div className="song-list-body">
        {songs.map((song, index) => (
          <div
            key={song.id}
            className={`song-row ${currentSong?.id === song.id ? 'active' : ''}`}
            onClick={() => onSongSelect(song)}
          >
            <div className="song-cell number">
              {currentSong?.id === song.id && isPlaying ? (
                <div className="playing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              ) : (
                <span className="song-number">{index + 1}</span>
              )}
              <button className="play-button">
                <svg viewBox="0 0 24 24" width="16" height="16">
                  <path fill="currentColor" d="M8 5v14l11-7z"/>
                </svg>
              </button>
            </div>

            <div className="song-cell title">
              <img src={song.coverUrl} alt={song.title} className="song-cover" />
              <div className="song-info">
                <span className="song-title">{song.title}</span>
                <span className="song-artist">{song.artist}</span>
              </div>
            </div>

            <div className="song-cell album">
              <span>{song.album}</span>
            </div>

            <div className="song-cell duration">
              <button className="like-button">
                <svg viewBox="0 0 24 24" width="16" height="16">
                  <path fill="currentColor" d="M8.667 1.912a6.257 6.257 0 017.462 0l.905.682a8.253 8.253 0 013.426 5.03l.07.468a8.253 8.253 0 01-2.108 6.612l-6.27 6.746a1.75 1.75 0 01-2.564 0l-6.27-6.746a8.253 8.253 0 01-2.108-6.612l.07-.468a8.253 8.253 0 013.426-5.03l.905-.682zm6.316 1.467a4.756 4.756 0 00-5.667 0l-.905.682a6.253 6.253 0 00-2.596 3.808l-.071.468a6.253 6.253 0 001.596 5.011L12 19.314l5.66-6.092a6.253 6.253 0 001.596-5.011l-.071-.468a6.253 6.253 0 00-2.596-3.808l-.905-.682-.701.126z"/>
                </svg>
              </button>
              <span className="song-duration">{formatDuration(song.duration)}</span>
              <button className="more-button">
                <svg viewBox="0 0 24 24" width="16" height="16">
                  <path fill="currentColor" d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SongList;

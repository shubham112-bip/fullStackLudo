import React, { useState } from 'react';
import { X, Play, Users, Sparkles } from 'lucide-react';
import {
  DEFAULT_PLAYERS_CONFIG,
  PLAYER_COLORS,
  AVAILABLE_AVATARS,
} from '../../game/constants';

export function PlayerSetupModal({
  isOpen,
  onClose,
  onStartGame,
  initialPlayerCount = 4,
}) {
  const [playerCount, setPlayerCount] = useState(initialPlayerCount);
  const [players, setPlayers] = useState(() => {
    return DEFAULT_PLAYERS_CONFIG[initialPlayerCount].map((p) => ({ ...p }));
  });

  if (!isOpen) return null;

  // Handle changing player count (2 to 4)
  const handleSelectCount = (count) => {
    setPlayerCount(count);
    const defaults = DEFAULT_PLAYERS_CONFIG[count];
    setPlayers(
      defaults.map((defP, idx) => {
        const existing = players[idx];
        return {
          ...defP,
          name: existing?.name || defP.name,
          avatar: existing?.avatar || defP.avatar,
          colorKey: existing?.colorKey || defP.colorKey,
        };
      })
    );
  };

  const handleNameChange = (idx, name) => {
    setPlayers((prev) =>
      prev.map((p, i) => (i === idx ? { ...p, name } : p))
    );
  };

  const handleAvatarChange = (idx, avatar) => {
    setPlayers((prev) =>
      prev.map((p, i) => (i === idx ? { ...p, avatar } : p))
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onStartGame(playerCount, { players });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Users className="text-blue-600" size={22} />
            <h2 className="modal-title">New Game Setup</h2>
          </div>
          <button type="button" className="btn-icon" onClick={onClose} aria-label="Close setup modal">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form-layout">
          <div className="modal-body">
            {/* Player Count Selector (2, 3, 4) */}
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, marginBottom: '6px', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Choose Number of Players
              </label>
              <div style={{ display: 'flex', gap: '8px' }}>
                {[2, 3, 4].map((count) => (
                  <button
                    key={`cnt-${count}`}
                    type="button"
                    onClick={() => handleSelectCount(count)}
                    style={{
                      flex: 1,
                      padding: '8px 0',
                      borderRadius: '10px',
                      fontWeight: 800,
                      fontSize: '1rem',
                      background: playerCount === count ? '#3B82F6' : '#F1F5F9',
                      color: playerCount === count ? '#FFFFFF' : '#334155',
                      border: '2px solid',
                      borderColor: playerCount === count ? '#2563EB' : 'transparent',
                      boxShadow: playerCount === count ? '0 3px 8px rgba(37,99,235,0.25)' : 'none',
                      transition: 'all 0.15s ease',
                      cursor: 'pointer',
                    }}
                  >
                    {count}
                  </button>
                ))}
              </div>
              <div style={{ marginTop: '4px', fontSize: '0.72rem', color: '#64748B' }}>
                ⭐ Classic 15×15 Board (Red, Green, Yellow, Blue).
              </div>
            </div>

            {/* Player Configuration Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {players.slice(0, playerCount).map((player, idx) => {
                const colorCfg = PLAYER_COLORS[player.colorKey] || PLAYER_COLORS.red;

                return (
                  <div
                    key={`setup-player-${player.id}`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '8px 12px',
                      borderRadius: '10px',
                      background: colorCfg.bg,
                      border: `1.5px solid ${colorCfg.border}`,
                    }}
                  >
                    {/* Avatar Picker */}
                    <select
                      value={player.avatar}
                      onChange={(e) => handleAvatarChange(idx, e.target.value)}
                      aria-label={`Select avatar for Player ${idx + 1}`}
                      style={{
                        fontSize: '1.2rem',
                        background: '#FFFFFF',
                        border: '1px solid #CBD5E1',
                        borderRadius: '8px',
                        padding: '2px 4px',
                        cursor: 'pointer',
                        flexShrink: 0,
                      }}
                    >
                      {AVAILABLE_AVATARS.map((av) => (
                        <option key={av} value={av}>
                          {av}
                        </option>
                      ))}
                    </select>

                    {/* Player Name Input */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <input
                        type="text"
                        value={player.name}
                        onChange={(e) => handleNameChange(idx, e.target.value)}
                        maxLength={16}
                        placeholder={`Player ${idx + 1}`}
                        aria-label={`Name for Player ${idx + 1}`}
                        style={{
                          width: '100%',
                          padding: '6px 10px',
                          borderRadius: '6px',
                          border: '1px solid #CBD5E1',
                          background: '#FFFFFF',
                          fontSize: '0.85rem',
                          fontWeight: 700,
                          color: '#0F172A',
                          boxSizing: 'border-box',
                        }}
                      />
                    </div>

                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        color: colorCfg.text,
                        textTransform: 'uppercase',
                        flexShrink: 0,
                      }}
                    >
                      {colorCfg.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sticky Modal Footer with Start Game */}
          <div className="modal-footer">
            <button
              type="button"
              className="btn-secondary"
              onClick={onClose}
              style={{ padding: '7px 14px', fontSize: '0.85rem' }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary"
              style={{ padding: '7px 18px', fontSize: '0.85rem' }}
            >
              <Play size={16} />
              <span>Start Game</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

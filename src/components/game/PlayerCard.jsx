import React from 'react';
import { PLAYER_COLORS } from '../../game/constants';
import { calculatePlayerPieceStats } from '../../game/turnManager';

export function PlayerCard({
  player,
  isActive = false,
  pieces = [],
}) {
  const colorCfg = PLAYER_COLORS[player.colorKey] || PLAYER_COLORS.red;
  const stats = calculatePlayerPieceStats(pieces);

  return (
    <div
      className={`player-card ${isActive ? 'is-active' : ''}`}
      style={{
        '--card-theme-color': colorCfg.hex,
        '--card-glow-color': colorCfg.hex + '33',
      }}
    >
      {/* Top Row: Avatar, Name, Color badge, Turn indicator */}
      <div className="player-card-header">
        <div className="player-card-profile">
          <div
            className="player-avatar-circle"
            style={{
              backgroundColor: colorCfg.bg,
              borderColor: colorCfg.border,
            }}
          >
            {player.avatar || '🦁'}
          </div>
          <div className="player-card-name-group">
            <h3 className="player-card-name" title={player.name}>{player.name}</h3>
            <span
              className="player-card-color-label"
              style={{
                color: colorCfg.text,
              }}
            >
              {colorCfg.name}
            </span>
          </div>
        </div>

        {isActive && (
          <span className="player-turn-indicator">
            Turn
          </span>
        )}
      </div>

      {/* Piece Statistics */}
      <div className="compact-card-footer">
        <div className="piece-stat-grid">
          <div className="piece-stat-item" title="Pawns in base">
            <span className="label">Base</span>
            <span className="val">{stats.inBase}</span>
          </div>
          <div className="piece-stat-item" title="Pawns on track">
            <span className="label">Board</span>
            <span className="val">{stats.onBoard}</span>
          </div>
          <div className="piece-stat-item" title="Pawns finished">
            <span className="label">Home</span>
            <span className="val" style={{ color: stats.finished === 4 ? '#16A34A' : 'inherit' }}>
              {stats.finished}/4
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

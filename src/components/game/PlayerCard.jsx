import React from 'react';
import { PLAYER_COLORS } from '../../game/constants';

export function PlayerCard({
  player,
  isActive = false,
}) {
  const colorCfg = PLAYER_COLORS[player.colorKey] || PLAYER_COLORS.red;

  return (
    <div
      className={`player-card ${isActive ? 'is-active' : ''}`}
      style={{
        '--card-theme-color': colorCfg.hex,
        '--card-glow-color': colorCfg.hex + '33',
      }}
    >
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
    </div>
  );
}

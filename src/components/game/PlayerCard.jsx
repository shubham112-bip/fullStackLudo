import React from 'react';
import { Plus, Minus, RotateCcw } from 'lucide-react';
import { PLAYER_COLORS } from '../../game/constants';
import { calculatePlayerPieceStats } from '../../game/turnManager';

export function PlayerCard({
  player,
  isActive = false,
  pieces = [],
  score = 0,
  onAdjustScore,
  onResetScore,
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

      {/* Piece Statistics & Score in a single compact row */}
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

        {/* Manual Score Controls */}
        <div className="manual-score-row">
          <div className="score-display-box">
            <span className="score-label">Score:</span>
            <span className="score-num">{score}</span>
          </div>

          <div className="score-btn-group">
            <button
              type="button"
              className="btn-score-ctrl"
              onClick={() => onAdjustScore(player.id, 1)}
              title="Add 1 point"
              aria-label="Add 1 point"
            >
              <Plus size={11} />
            </button>
            <button
              type="button"
              className="btn-score-ctrl"
              onClick={() => onAdjustScore(player.id, -1)}
              disabled={score <= 0}
              title="Subtract 1 point"
              aria-label="Subtract 1 point"
              style={{ opacity: score <= 0 ? 0.4 : 1 }}
            >
              <Minus size={11} />
            </button>
            <button
              type="button"
              className="btn-score-ctrl btn-score-reset"
              onClick={() => onResetScore(player.id)}
              title="Reset score"
            >
              <RotateCcw size={10} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

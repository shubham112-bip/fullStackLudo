import React from 'react';
import { X, BookOpen, Shield, Dices, Swords, Trophy, Sparkles } from 'lucide-react';

export function RulesModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BookOpen className="text-blue-600" size={22} />
            <h2 className="modal-title">Official Ludo Rules</h2>
          </div>
          <button type="button" className="btn-icon" onClick={onClose} aria-label="Close rules modal">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.84rem', color: '#334155' }}>
          {/* Rule 1 */}
          <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '6px', background: '#DBEAFE', color: '#1E40AF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Dices size={16} />
            </div>
            <div>
              <h4 style={{ fontWeight: 700, color: '#0F172A', marginBottom: '2px', fontSize: '0.86rem' }}>Entering the Track (Roll 6)</h4>
              <p style={{ lineHeight: 1.4 }}>Each player begins with 4 pieces in their home base. A piece can only leave the base and enter the starting square upon rolling a <strong>6</strong>.</p>
            </div>
          </div>

          {/* Rule 2 */}
          <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '6px', background: '#FEF9C3', color: '#854D0E', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Sparkles size={16} />
            </div>
            <div>
              <h4 style={{ fontWeight: 700, color: '#0F172A', marginBottom: '2px', fontSize: '0.86rem' }}>Extra Turns (Bonus Rolls)</h4>
              <p style={{ lineHeight: 1.4 }}>A player receives an immediate extra turn whenever they roll a <strong>6</strong>, <strong>capture an opponent</strong>, or safely <strong>finish a piece</strong> in the center.</p>
            </div>
          </div>

          {/* Rule 3 */}
          <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '6px', background: '#FEE2E2', color: '#991B1B', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Swords size={16} />
            </div>
            <div>
              <h4 style={{ fontWeight: 700, color: '#0F172A', marginBottom: '2px', fontSize: '0.86rem' }}>Capturing Opponents</h4>
              <p style={{ lineHeight: 1.4 }}>Landing on an opponent's piece on any regular track square captures it! The captured piece is sent back to its owner's base.</p>
            </div>
          </div>

          {/* Rule 4 */}
          <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '6px', background: '#DCFCE7', color: '#166534', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Shield size={16} />
            </div>
            <div>
              <h4 style={{ fontWeight: 700, color: '#0F172A', marginBottom: '2px', fontSize: '0.86rem' }}>Safe Squares (Star & Start Cells)</h4>
              <p style={{ lineHeight: 1.4 }}>Starting squares and squares marked with a star (★) are safe zones. Pieces resting on safe squares cannot be captured, and multiple pieces can safely share them.</p>
            </div>
          </div>

          {/* Rule 5 */}
          <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '6px', background: '#F3E8FF', color: '#6B21A8', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Trophy size={16} />
            </div>
            <div>
              <h4 style={{ fontWeight: 700, color: '#0F172A', marginBottom: '2px', fontSize: '0.86rem' }}>Home Lane, Exact Finish & Winning</h4>
              <p style={{ lineHeight: 1.4 }}>After completing the main circuit, pieces enter the player's colored home lane. An <strong>exact roll</strong> is required to land directly on the center finish. The first player to finish all <strong>4 pieces</strong> wins!</p>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" className="btn-primary" onClick={onClose} style={{ padding: '7px 18px', fontSize: '0.85rem' }}>
            Got It!
          </button>
        </div>
      </div>
    </div>
  );
}

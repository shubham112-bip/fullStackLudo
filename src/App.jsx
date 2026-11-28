import React, { useState, useEffect } from 'react';
import { useGame } from './hooks/useGame';
import { useSound } from './hooks/useSound';
import { Header } from './components/Header';
import { GameStatus } from './components/game/GameStatus';
import { GameBoard } from './components/board/GameBoard';
import { PlayerCard } from './components/game/PlayerCard';
import { Dice } from './components/game/Dice';
import { PlayerSetupModal } from './components/modals/PlayerSetupModal';
import { RulesModal } from './components/modals/RulesModal';
import { SettingsModal } from './components/modals/SettingsModal';
import { WinnerModal } from './components/modals/WinnerModal';

import './styles/global.css';
import './styles/board.css';
import './styles/components.css';
import './styles/responsive.css';

export function App() {
  const {
    muted: soundMuted,
    toggleMute: onToggleSound,
    playDiceRoll,
    playPieceMove,
    playCapture,
    playBonusChime,
    playFinishPiece,
    playVictory,
  } = useSound(false);

  const {
    state,
    movementSpeed,
    setMovementSpeed,
    rollDice,
    movePiece,
    passTurn,
    adjustScore,
    resetPlayerScore,
    startNewGame,
    rematch,
  } = useGame(4, {}, playPieceMove);

  // Modal Visibility States
  const [showSetupModal, setShowSetupModal] = useState(false);
  const [showRulesModal, setShowRulesModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);

  const activePlayer = state.players[state.currentPlayerIndex];

  // Sound triggering on game events
  useEffect(() => {
    if (state.lastEvent) {
      if (state.lastEvent.type === 'CAPTURE') {
        playCapture();
      } else if (state.lastEvent.type === 'FINISH') {
        playFinishPiece();
      } else if (state.lastEvent.type === 'EXTRA_TURN' || state.lastEvent.type === 'BONUS') {
        playBonusChime();
      } else if (state.lastEvent.type === 'WIN') {
        playVictory();
      }
    }
  }, [state.lastEvent, playCapture, playFinishPiece, playBonusChime, playVictory]);

  const handleRollDice = () => {
    playDiceRoll();
    rollDice();
  };

  const handlePieceClick = (pieceId) => {
    movePiece(pieceId);
  };

  return (
    <div className="ludo-app-root">
      {/* Top Header */}
      <Header
        playerCount={state.playerCount}
        soundMuted={soundMuted}
        onToggleSound={onToggleSound}
        onOpenRules={() => setShowRulesModal(true)}
        onOpenSettings={() => setShowSettingsModal(true)}
        onOpenNewGame={() => setShowSetupModal(true)}
      />

      {/* Main Single-Screen Game Layout */}
      <div className="game-screen-wrapper">
        {/* Compact Player Cards (Scoreboard) */}
        <section className="compact-scoreboard-section">
          <div className="scoreboard-title-bar">
            <h2 className="scoreboard-heading">
              Scoreboard ({state.playerCount}P)
            </h2>
          </div>

          <div className={`player-cards-container players-count-${state.players.length}`}>
            {state.players.map((player, idx) => (
              <PlayerCard
                key={player.id}
                player={player}
                isActive={idx === state.currentPlayerIndex && state.gameStatus !== 'GAME_OVER'}
                pieces={state.pieces[player.id]}
                score={state.scores[player.id] || 0}
                onAdjustScore={adjustScore}
                onResetScore={resetPlayerScore}
              />
            ))}
          </div>
        </section>

        {/* Central Ludo Board */}
        <main className="board-center-column">
          <GameBoard
            players={state.players}
            activePlayerId={activePlayer?.id}
            pieces={state.pieces}
            legalMoves={state.legalMoves}
            hasBaseAction={state.hasBaseAction}
            onPieceClick={handlePieceClick}
          />
        </main>

        {/* Dice Controls */}
        <section className="controls-center-bar">
          <Dice
            diceValue={state.diceValue}
            isRolling={state.isRolling}
            diceRolled={state.diceRolled}
            activePlayer={activePlayer}
            onRoll={handleRollDice}
            canRoll={!state.diceRolled && !state.isRolling && !state.isAutoMoving && !state.isMovingPiece && state.gameStatus === 'WAITING_ROLL'}
            hasBaseAction={state.hasBaseAction}
            basePieceIdToEnter={state.basePieceIdToEnter}
            onPieceClick={handlePieceClick}
          />
        </section>

        {/* Dynamic Status / Action Banner */}
        <GameStatus
          activePlayer={activePlayer}
          gameStatus={state.gameStatus}
          diceRolled={state.diceRolled}
          diceValue={state.diceValue}
          legalMoves={state.legalMoves}
          hasBaseAction={state.hasBaseAction}
          basePieceIdToEnter={state.basePieceIdToEnter}
          onPieceClick={handlePieceClick}
          lastEvent={state.lastEvent}
        />
      </div>

      {/* Modals */}
      <PlayerSetupModal
        isOpen={showSetupModal}
        onClose={() => setShowSetupModal(false)}
        initialPlayerCount={state.playerCount}
        onStartGame={startNewGame}
      />

      <RulesModal
        isOpen={showRulesModal}
        onClose={() => setShowRulesModal(false)}
      />

      <SettingsModal
        isOpen={showSettingsModal}
        onClose={() => setShowSettingsModal(false)}
        soundMuted={soundMuted}
        onToggleSound={onToggleSound}
        movementSpeed={movementSpeed}
        onSetMovementSpeed={setMovementSpeed}
        rules={state.rules}
      />

      <WinnerModal
        isOpen={state.gameStatus === 'GAME_OVER' && !!state.winner}
        winner={state.winner}
        onRematch={rematch}
        onNewGame={() => setShowSetupModal(true)}
      />
    </div>
  );
}

export default App;

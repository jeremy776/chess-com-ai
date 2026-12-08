import React, { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { Chess } from 'chess.js';
import { NavigationSidebar } from './components/NavigationSidebar';
import { Chessboard } from './components/Chessboard';
import { PlayerHeader } from './components/PlayerHeader';
import { GamePanel } from './components/GamePanel';
import { BotSelectorModal } from './components/BotSelectorModal';
import { GameOverModal } from './components/GameOverModal';
import { BOTS } from './ai/chessEngine';
import {
  playMoveSound,
  playCaptureSound,
  playCheckSound,
  playVictorySound,
  playDefeatSound
} from './utils/sound';

export function App() {
  const [chess] = useState(() => new Chess());
  const [fen, setFen] = useState(chess.fen());
  const [selectedBotId, setSelectedBotId] = useState('stockbot');
  const [playerColor, setPlayerColor] = useState('w');
  const [isAiThinking, setIsAiThinking] = useState(false);
  const analysisWorkerRef = useRef(null);
  const analysisRequestRef = useRef(0);
  const isFlipped = playerColor === 'b';
  const [isMuted] = useState(false);
  const [history, setHistory] = useState([]);
  const [lastMove, setLastMove] = useState(null);
  const [botQuote, setBotQuote] = useState("You're trying to muscle in on my chess turf?");
  const [hintMove, setHintMove] = useState(null);
  const [isBotModalOpen, setIsBotModalOpen] = useState(false);

  // Game over state
  const [gameOver, setGameOver] = useState(false);
  const [gameOverResult, setGameOverResult] = useState('');
  const [gameOverReason, setGameOverReason] = useState('');
  const [isPlayerWinner, setIsPlayerWinner] = useState(false);

  const selectedBot = useMemo(
    () => BOTS.find((b) => b.id === selectedBotId) || BOTS[0],
    [selectedBotId]
  );

  const aiColor = playerColor === 'w' ? 'b' : 'w';

  // Calculate captured pieces
  const { capturedWhite, capturedBlack, materialDiff } = useMemo(() => {
    if (!fen) return { capturedWhite: [], capturedBlack: [], materialDiff: 0 };
    const fullSet = { p: 8, n: 2, b: 2, r: 2, q: 1 };
    const currentCounts = { w: { p: 0, n: 0, b: 0, r: 0, q: 0 }, b: { p: 0, n: 0, b: 0, r: 0, q: 0 } };

    chess.board().forEach((row) => {
      row.forEach((piece) => {
        if (piece && piece.type !== 'k') {
          currentCounts[piece.color][piece.type] =
            (currentCounts[piece.color][piece.type] || 0) + 1;
        }
      });
    });

    const capW = []; // White pieces captured by Black
    const capB = []; // Black pieces captured by White

    let scoreW = 0;
    let scoreB = 0;
    const valMap = { p: 1, n: 3, b: 3, r: 5, q: 9 };

    Object.keys(fullSet).forEach((type) => {
      const lostW = fullSet[type] - (currentCounts.w[type] || 0);
      for (let i = 0; i < lostW; i++) capW.push(type);

      const lostB = fullSet[type] - (currentCounts.b[type] || 0);
      for (let i = 0; i < lostB; i++) capB.push(type);

      scoreW += (currentCounts.w[type] || 0) * valMap[type];
      scoreB += (currentCounts.b[type] || 0) * valMap[type];
    });

    return {
      capturedWhite: capW,
      capturedBlack: capB,
      materialDiff: scoreW - scoreB
    };
  }, [fen, chess]);

  // Check game end conditions
  const checkGameEnd = useCallback(
    (currentChess) => {
      if (currentChess.isCheckmate()) {
        const winner = currentChess.turn() === 'w' ? 'b' : 'w';
        const playerWon = winner === playerColor;
        setGameOver(true);
        setGameOverResult(playerWon ? 'Menang' : 'Kalah');
        setGameOverReason(`Skakmat! ${winner === 'w' ? 'Putih' : 'Hitam'} memenangkan pertandingan.`);
        setIsPlayerWinner(playerWon);

        if (playerWon) {
          playVictorySound(isMuted);
          setBotQuote(selectedBot.quotes.lose);
        } else {
          playDefeatSound(isMuted);
          setBotQuote(selectedBot.quotes.win);
        }
        return true;
      }

      if (currentChess.isDraw()) {
        let reason = 'Permainan remis.';
        if (currentChess.isStalemate()) reason = 'Remis karena Stalemate (tidak ada langkah legal).';
        else if (currentChess.isThreefoldRepetition()) reason = 'Remis karena pengulangan langkah 3 kali.';
        else if (currentChess.isInsufficientMaterial()) reason = 'Remis karena materi tidak mencukupi.';

        setGameOver(true);
        setGameOverResult('Remis');
        setGameOverReason(reason);
        setIsPlayerWinner(false);
        setBotQuote('Permainan imbang!');
        return true;
      }

      return false;
    },
    [playerColor, isMuted, selectedBot]
  );

  // Compute a recommendation for the selected side without playing it.
  const triggerAiMove = useCallback(
    (currentChess) => {
      if (currentChess.isGameOver() || currentChess.turn() !== playerColor) return;
      analysisWorkerRef.current?.terminate();
      const requestId = ++analysisRequestRef.current;
      const worker = new Worker(new URL('./ai/chessWorker.js', import.meta.url), { type: 'module' });
      analysisWorkerRef.current = worker;
      setIsAiThinking(true);
      worker.onmessage = ({ data }) => {
        if (requestId !== analysisRequestRef.current) return;
        if (data.result?.move) setHintMove(data.result.move);
        setIsAiThinking(false);
        worker.terminate();
        analysisWorkerRef.current = null;
      };
      worker.onerror = (error) => {
        console.error('AI analysis error:', error);
        if (requestId === analysisRequestRef.current) setIsAiThinking(false);
        worker.terminate();
        if (analysisWorkerRef.current === worker) analysisWorkerRef.current = null;
      };
      worker.postMessage({ fen: currentChess.fen(), botId: selectedBotId });
    },
    [selectedBotId, playerColor]
  );

  const cancelAnalysis = useCallback(() => {
    analysisRequestRef.current += 1;
    analysisWorkerRef.current?.terminate();
    analysisWorkerRef.current = null;
    setIsAiThinking(false);
  }, []);

  useEffect(() => () => analysisWorkerRef.current?.terminate(), []);

  useEffect(() => {
    if (!gameOver && chess.turn() === playerColor) triggerAiMove(chess);
  }, [fen, gameOver, playerColor, chess, triggerAiMove]);

  // Player move
  const handlePlayerMove = useCallback(
    (moveData) => {
      if (isAiThinking || gameOver) return;
      try {
        const moveResult = chess.move(moveData);
        if (moveResult) {
          setFen(chess.fen());
          setLastMove({ from: moveResult.from, to: moveResult.to });
          setHistory([...chess.history({ verbose: true })]);
          setHintMove(null);

          if (moveResult.captured) {
            playCaptureSound(isMuted);
          } else {
            playMoveSound(isMuted);
          }

          if (chess.inCheck()) {
            playCheckSound(isMuted);
            setBotQuote(selectedBot.quotes.check);
          }

          checkGameEnd(chess);
          return { ok: true };
        }
      } catch (error) {
        return { ok: false, message: error.message || 'Langkah tidak valid.' };
      }
      return { ok: false, message: 'Langkah tidak valid.' };
    },
    [chess, isAiThinking, gameOver, playerColor, isMuted, selectedBot, checkGameEnd]
  );

  // Reset Game
  const handleResetGame = () => {
    cancelAnalysis();
    chess.reset();
    setFen(chess.fen());
    setHistory([]);
    setLastMove(null);
    setGameOver(false);
    setHintMove(null);
    setBotQuote(selectedBot.quotes.start);

    setHintMove(null);
  };

  // Undo Move
  const handleUndoMove = () => {
    if (isAiThinking || history.length < 1) return;
    cancelAnalysis();
    chess.undo();
    setFen(chess.fen());
    const hist = chess.history({ verbose: true });
    setHistory(hist);
    const last = hist[hist.length - 1];
    setLastMove(last ? { from: last.from, to: last.to } : null);
    setGameOver(false);
    setHintMove(null);
    setBotQuote('Langkah ditarik kembali. Giliranmu!');
  };

  // Resign
  const handleResign = () => {
    if (gameOver) return;
    setGameOver(true);
    setGameOverResult('Kalah');
    setGameOverReason('Anda menyerah (Resigned).');
    setIsPlayerWinner(false);
    playDefeatSound(isMuted);
    setBotQuote(selectedBot.quotes.win);
  };

  // Hint
  const handleGetHint = () => {
    if (isAiThinking || gameOver || chess.turn() !== playerColor) return;
    triggerAiMove(chess);
  };

  // Switch Bot & Restart Game from scratch
  const handleSelectBot = (botId) => {
    cancelAnalysis();
    setSelectedBotId(botId);
    const b = BOTS.find((item) => item.id === botId);

    // Reset chess board & history
    chess.reset();
    setFen(chess.fen());
    setHistory([]);
    setLastMove(null);
    setGameOver(false);
    setGameOverResult('');
    setGameOverReason('');
    setIsPlayerWinner(false);
    setHintMove(null);
    setIsAiThinking(false);

    if (b) {
      setBotQuote(b.quotes.start);
    }

  };

  const handleSelectColor = (color) => {
    cancelAnalysis();
    setPlayerColor(color);
    chess.reset();
    setFen(chess.fen());
    setHistory([]);
    setLastMove(null);
    setGameOver(false);
    setGameOverResult('');
    setGameOverReason('');
    setIsPlayerWinner(false);
    setHintMove(null);
    setIsAiThinking(false);
  };

  return (
    <div className="cc-synth-app-root">
      {/* Left Navigation Sidebar */}
      <NavigationSidebar />

      {/* Main Chess Arena */}
      <main className="cc-synth-main-arena">
        {/* Board & Player Headers Section */}
        <section className="cc-synth-board-area">
          {/* Top: Opponent Bot Header */}
          <PlayerHeader
            name={`Lawan · ${aiColor === 'w' ? 'Putih' : 'Hitam'}`}
            rating=""
            flag={null}
            avatar="♟️"
            avatarImage="/assets/chess-theme/user-image.svg"
            isBot={false}
            isThinking={isAiThinking}
            capturedPieces={aiColor === 'w' ? capturedBlack : capturedWhite}
            materialDiff={aiColor === 'w' ? materialDiff : -materialDiff}
            speechQuote={botQuote}
            color={aiColor}
            onOpenBotModal={() => setIsBotModalOpen(true)}
          />

          {/* Center: Ocean Teal Board */}
          <div className="cc-synth-board-center">
            <Chessboard
              chess={chess}
              onMakeMove={handlePlayerMove}
              isFlipped={isFlipped}
              lastMove={lastMove}
              hintMove={hintMove}
              disabled={isAiThinking || gameOver}
              inCheck={chess.inCheck()}
            />
          </div>

          {/* Bottom: Player Header (Guest) */}
          <PlayerHeader
            name={`Anda · ${playerColor === 'w' ? 'Putih' : 'Hitam'}`}
            rating=""
            flag={null}
            avatar="♟️"
            avatarImage="/assets/chess-theme/user-image.svg"
            isBot={false}
            isThinking={isAiThinking && chess.turn() === playerColor && !gameOver}
            capturedPieces={playerColor === 'w' ? capturedBlack : capturedWhite}
            materialDiff={playerColor === 'w' ? materialDiff : -materialDiff}
            color={playerColor}
          />
        </section>

        {/* Right: Lawan Bot Panel */}
        <section className="cc-synth-sidebar-area">
          <GamePanel
            bot={selectedBot}
            botQuote={botQuote}
            history={history}
            onResetGame={handleResetGame}
            onUndoMove={handleUndoMove}
            onResign={handleResign}
            onGetHint={handleGetHint}
            hintMove={hintMove}
            isAiThinking={isAiThinking}
            gameOver={gameOver}
            onOpenBotModal={() => setIsBotModalOpen(true)}
            playerColor={playerColor}
            sideToMove={chess.turn()}
            onSelectColor={handleSelectColor}
            onSubmitMove={handlePlayerMove}
          />
        </section>
      </main>

      {/* Bot Selector Modal */}
      <BotSelectorModal
        isOpen={isBotModalOpen}
        onClose={() => setIsBotModalOpen(false)}
        selectedBotId={selectedBotId}
        onSelectBot={handleSelectBot}
      />

      {/* Game Over Modal */}
      <GameOverModal
        isOpen={gameOver}
        onClose={() => setGameOver(false)}
        result={gameOverResult}
        reason={gameOverReason}
        onPlayAgain={handleResetGame}
        isPlayerWinner={isPlayerWinner}
      />
    </div>
  );
}

export default App;

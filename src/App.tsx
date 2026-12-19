import { createInitialGameState, Player, type GameState } from './state.js';
import { playMove } from './game.js';
import { loadGameState, saveGameState } from './api/serverStorageHandler.js';
import { loadGameStateFromLocalStorage, saveGameStateToLocalStorage } from './api/localStorageHandler.js';
import { Board } from './components/Board.js';
import { GameStatus } from './components/GameStatus.js';
import { GameActions } from './components/GameActions.js';
import { LocalStorageActions, ServerStorageActions } from './components/StorageActions.js';

const getErrorMessage = (error: unknown): string =>
error instanceof Error ? error.message : 'Unbekannter Fehler';

export const App = () => {
    const { useState } = React;
    const [gameState, setGameState] = useState<GameState>(createInitialGameState());
    const [message, setMessage] = useState<string | null>(null);

    const makeMove = (column: number) => {
        setMessage(null);
        setGameState((prevState: GameState) => {
            const next = structuredClone(prevState); // don't mutate!
            playMove(next, column);
            return next;
        });
    };

    const handleNewGame = () => {
        setGameState(createInitialGameState());
        setMessage(null);
    };

    const handleLoadGame = async () => {
        try {
            setGameState(await loadGameState());
            setMessage('Spiel vom Server geladen.');
        } catch (error) {
            setMessage(`Laden fehlgeschlagen: ${getErrorMessage(error)}`);
        }
    };

    const handleSaveGame = async () => {
        try {
            await saveGameState(gameState);
            setMessage('Spiel gespeichert.');
        } catch (error) {
            setMessage(`Speichern fehlgeschlagen: ${getErrorMessage(error)}`);
        }
    };

    const handleLoadFromStorage = () => {
        try {
            setGameState(loadGameStateFromLocalStorage());
            setMessage('Spiel aus Local Storage geladen.');
        } catch (error) {
            setMessage(`Laden aus Local Storage fehlgeschlagen: ${getErrorMessage(error)}`);
        }
    };

    const handleSaveToStorage = () => {
        try {
            saveGameStateToLocalStorage(gameState);
            setMessage('Spiel in Local Storage gespeichert.');
        } catch (error) {
            setMessage(`Speichern in Local Storage fehlgeschlagen: ${getErrorMessage(error)}`);
        }
    };

    const handleUndo = () => {
        setGameState((prevState: GameState) => {
            const nextGameState = structuredClone(prevState); // don't mutate!
            const lastMove = nextGameState.moves.pop();

            // Reset the board state and current player if there was a last move
            if (lastMove) {
                nextGameState.board[lastMove.row][lastMove.column] = Player.Empty;
                nextGameState.currentPlayer = lastMove.player;
                nextGameState.winner = null;
                nextGameState.isDraw = false;
            }
            return nextGameState;
        });
    }

    return (
        <main className="game">
        <h1>Connect Four</h1>
        <GameStatus gameState={gameState} message={message} />
        <Board gameState={gameState} onColumnClick={makeMove} />
        <GameActions onNewGame={handleNewGame} onUndo={handleUndo} />
        <LocalStorageActions onLoadGameLocalStorage={handleLoadFromStorage} onSaveGameLocalStorage={handleSaveToStorage} />
        <ServerStorageActions onLoadGameServer={handleLoadGame} onSaveGameServer={handleSaveGame} />
        </main>
    );
};

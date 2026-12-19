import { createInitialGameState, Player, type GameState } from './state.js';
import { playMove } from './game.js';
import { isServerStorageAvailable, loadGameState, saveGameState} from './api/serverStorageHandler.js';
import { loadGameStateFromLocalStorage, saveGameStateToLocalStorage } from './api/localStorageHandler.js';
import { Board } from './components/Board.js';
import { GameStatus } from './components/GameStatus.js';
import { GameActions } from './components/GameActions.js';
import { LocalStorageActions, ServerStorageActions } from './components/StorageActions.js';

const getErrorMessage = (error: unknown): string =>
error instanceof Error ? error.message : 'Unknown error';

export const App = () => {
    const { useState, useEffect } = React;
    const [gameState, setGameState] = useState<GameState>(createInitialGameState());
    const [message, setMessage] = useState<string | null>(null);
    const [serverStorageAvailable, setServerStorageAvailable] = useState(false);
    
    useEffect(() => {
    isServerStorageAvailable().then(setServerStorageAvailable);
    }, []);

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
            setMessage('Game loaded from server.');
        } catch (error) {
            setMessage(`Load failed: ${getErrorMessage(error)}`);
        }
    };

    const handleSaveGame = async () => {
        try {
            await saveGameState(gameState);
            setMessage('Game saved to server.');
        } catch (error) {
            setMessage(`Save failed: ${getErrorMessage(error)}`);
        }
    };

    const handleLoadFromStorage = () => {
        try {
            setGameState(loadGameStateFromLocalStorage());
            setMessage('Game loaded from local storage.');
        } catch (error) {
            setMessage(`Load from local storage failed: ${getErrorMessage(error)}`);
        }
    };

    const handleSaveToStorage = () => {
        try {
            saveGameStateToLocalStorage(gameState);
            setMessage('Game saved to local storage.');
        } catch (error) {
            setMessage(`Save to local storage failed: ${getErrorMessage(error)}`);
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
        <GameActions onNewGame={handleNewGame} onUndo={handleUndo} canUndo={gameState.moves.length > 0} />
        <Board gameState={gameState} onColumnClick={makeMove} />
        <LocalStorageActions onLoadGameLocalStorage={handleLoadFromStorage} onSaveGameLocalStorage={handleSaveToStorage} />
        <ServerStorageActions onLoadGameServer={handleLoadGame} onSaveGameServer={handleSaveGame} serverStorageAvailable={serverStorageAvailable} />
        <a className="docs-link" href="https://github.com/felix-bieri/connect4#readme">Documentation</a>
        </main>
    );
};

import { Player, type GameState } from '../state.js';

interface GameStatusProps {
    gameState: GameState;
    message?: string | null;
}

const getPlayerName = (player: Player): string => {
    if (player === Player.Red) {
        return 'Red';
    }
    if (player === Player.Blue) {
        return 'Blue';
    }
    return '';
};

export const GameStatus = ({ gameState, message }: GameStatusProps) => {
    const statusText = message
        ?? (gameState.winner !== null
            ? `${getPlayerName(gameState.winner)} wins!`
            : gameState.isDraw
                ? "It's a draw!"
                : `${getPlayerName(gameState.currentPlayer)}'s turn.`);

    const isTurn = message == null && gameState.winner === null && !gameState.isDraw;
    const statusClass = message != null
        ? 'status-message'
        : gameState.winner !== null
            ? 'status-won'
            : gameState.isDraw
                ? 'status-draw'
                : 'status-turn';

    return (
        <p id="game-status" className={statusClass} aria-live="polite">
            {isTurn && (
                <span
                    className={`status-dot${gameState.currentPlayer === Player.Red ? ' red' : ' blue'}`}
                    aria-hidden="true"
                ></span>
            )}
            {statusText}
        </p>
    );
};

import { Player, type GameState } from '../state.js';

interface GameStatusProps {
    gameState: GameState;
    message?: string | null;
}

const getPlayerName = (player: Player): string => {
    if (player === Player.Red) {
        return 'Rot';
    }
    if (player === Player.Blue) {
        return 'Blau';
    }
    return '';
};

export const GameStatus = ({ gameState, message }: GameStatusProps) => {
    const statusText = message
        ?? (gameState.winner !== null
            ? `${getPlayerName(gameState.winner)} gewinnt!`
            : gameState.isDraw
                ? 'Unentschieden!'
                : `${getPlayerName(gameState.currentPlayer)} ist am Zug.`);

    return (
        <p id="game-status" aria-live="polite">{statusText}</p>
    );
};

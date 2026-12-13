import { Player } from '../state.js';
import type { GameState } from '../state.js';

interface BoardProps {
    gameState: GameState;
    onColumnClick: (column: number) => void;
}

export const Board = ({ gameState, onColumnClick }: BoardProps) => {
    const isColumnDisabled = (column: number) =>
        gameState.winner !== null
        || gameState.isDraw
        || gameState.board[0][column] !== Player.Empty;

    return (
        <div className="board" role="grid" aria-label="Spielbrett mit 7 Spalten und 6 Reihen">
            {gameState.board.map((row, rowIndex) => (
                <div key={rowIndex} className="row" role="row">
                    {row.map((piece, columnIndex) => (
                        <button
                            key={columnIndex}
                            type="button"
                            className="field"
                            role="gridcell"
                            disabled={isColumnDisabled(columnIndex)}
                            onClick={() => onColumnClick(columnIndex)}
                        >
                            <span className={`slot${piece === Player.Red ? ' red' : piece === Player.Blue ? ' blue' : ''}`}></span>
                        </button>
                    ))}
                </div>
            ))}
        </div>
    );
};

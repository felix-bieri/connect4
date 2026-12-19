interface GameActionsProps {
    onNewGame: () => void;
    onUndo: () => void;
    canUndo: boolean;
}

export const GameActions = ({ onNewGame, onUndo, canUndo }: GameActionsProps) => {
    return (
        <div className="game-actions">
            <button id="new-game" type="button" onClick={onNewGame}>New Game</button>
            <button id="undo" type="button" onClick={onUndo} disabled={!canUndo}>Undo Move</button>
        </div>
    );
};

interface GameActionsProps {
    onNewGame: () => void;
    onUndo: () => void;
}

export const GameActions = ({ onNewGame, onUndo }: GameActionsProps) => {
    return (
        <div className="game-actions">
            <button id="new-game" type="button" onClick={onNewGame}>New Game</button>
            <button id="undo" type="button" onClick={onUndo}>Undo Move</button>
        </div>
    );
};

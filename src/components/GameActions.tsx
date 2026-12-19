interface GameActionsProps {
    onNewGame: () => void;
    onUndo: () => void;
}

export const GameActions = ({ onNewGame, onUndo }: GameActionsProps) => {
    return (
        <div className="game-actions">
            <button type="button" onClick={onNewGame}>New Game</button>
            <button type="button" onClick={onUndo}>Undo</button>
        </div>
    );
};

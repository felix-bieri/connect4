interface GameActionsProps {
    onNewGame: () => void;
    onLoadGame: () => void;
    onSaveGame: () => void;
}

export const GameActions = ({ onNewGame, onLoadGame, onSaveGame }: GameActionsProps) => {
    return (
        <div className="game-actions">
            <button type="button" onClick={onNewGame}>Neues Spiel</button>
            <button type="button" onClick={onLoadGame}>Spiel Laden vom Server</button>
            <button type="button" onClick={onSaveGame}>Spiel Speichern vom Server</button>
        </div>
    );
};

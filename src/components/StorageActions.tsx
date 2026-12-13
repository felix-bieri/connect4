interface StorageActionsProps {
    onLoadGame: () => void;
    onSaveGame: () => void;
}

export const StorageActions = ({ onLoadGame, onSaveGame }: StorageActionsProps) => {
    return (
        <div className="storage-actions">
            <button type="button" onClick={onLoadGame}>Spiel Laden</button>
            <button type="button" onClick={onSaveGame}>Spiel Speichern</button>
        </div>
    );
};

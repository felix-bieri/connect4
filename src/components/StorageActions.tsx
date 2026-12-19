interface StorageActionsProps {
    onLoadGameLocalStorage: () => void;
    onSaveGameLocalStorage: () => void;
    onLoadGameServer: () => void;
    onSaveGameServer: () => void;
}

export const StorageActions = ({ onLoadGameLocalStorage, onSaveGameLocalStorage, onLoadGameServer, onSaveGameServer }: StorageActionsProps) => {
    return (
        <div className="storage-actions">
            <button type="button" onClick={onLoadGameLocalStorage}>Load Game from Local Storage</button>
            <button type="button" onClick={onSaveGameLocalStorage}>Save Game to Local Storage</button>
            <button type="button" onClick={onLoadGameServer}>Load Game from Server</button>
            <button type="button" onClick={onSaveGameServer}>Save Game to Server</button>
        </div>
    );
};

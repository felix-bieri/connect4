interface LocalStorageActionsProps {
    onLoadGameLocalStorage: () => void;
    onSaveGameLocalStorage: () => void;
}

interface ServerStorageActionsProps {
    onLoadGameServer: () => void;
    onSaveGameServer: () => void;
}

export const LocalStorageActions = ({ onLoadGameLocalStorage, onSaveGameLocalStorage }: LocalStorageActionsProps) => {
    return (
        <div className="storage-actions">
            <h2 className="storage-title">Local Storage</h2>
            <button id="load-game-local" type="button" onClick={onLoadGameLocalStorage}>Load</button>
            <button id="save-game-local" type="button" onClick={onSaveGameLocalStorage}>Save</button>
        </div>
    );
};

export const ServerStorageActions = ({ onLoadGameServer, onSaveGameServer }: ServerStorageActionsProps) => {
    return (
        <div className="storage-actions">
            <h2 className="storage-title">Server</h2>
            <button id="load-game-server" type="button" onClick={onLoadGameServer}>Load</button>
            <button id="save-game-server" type="button" onClick={onSaveGameServer}>Save</button>
        </div>
    );
};

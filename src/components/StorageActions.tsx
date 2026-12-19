interface LocalStorageActionsProps {
    onLoadGameLocalStorage: () => void;
    onSaveGameLocalStorage: () => void;
}

interface ServerStorageActionsProps {
    onLoadGameServer: () => void;
    onSaveGameServer: () => void;
    serverStorageAvailable: boolean;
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

export const ServerStorageActions = ({ onLoadGameServer, onSaveGameServer, serverStorageAvailable }: ServerStorageActionsProps) => {
    return (
        <div className="storage-actions">
            <h2 className="storage-title">Server Storage {!serverStorageAvailable && <span className="storage-unavailable-hint"> (not available)</span>}</h2>
            <button id="load-game-server" type="button" onClick={onLoadGameServer} disabled={!serverStorageAvailable}>
                Load
            </button>
            <button id="save-game-server" type="button" onClick={onSaveGameServer} disabled={!serverStorageAvailable}>
                Save
            </button>
        </div>
    );
};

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
            <button id="load-game-local" type="button" onClick={onLoadGameLocalStorage}>Load Game from Local Storage</button>
            <button id="save-game-local" type="button" onClick={onSaveGameLocalStorage}>Save Game to Local Storage</button>
        </div>
    );
};

export const ServerStorageActions = ({ onLoadGameServer, onSaveGameServer }: ServerStorageActionsProps) => {
    return (
        <div className="storage-actions">
            <button id="load-game-server" type="button" onClick={onLoadGameServer}>Load Game from Server</button>
            <button id="save-game-server" type="button" onClick={onSaveGameServer}>Save Game to Server</button>
        </div>
    );
};

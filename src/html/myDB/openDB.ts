const DB_NAME = "WebAudioDB";
const STORE_NAMES = [ "soundfonts", "midis" ];

export default function openDB(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, 1);

        request.onupgradeneeded = () => {
            const db = request.result;
	    STORE_NAMES.forEach(a => { if (!db.objectStoreNames.contains(a)) db.createObjectStore(a); });
        };

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

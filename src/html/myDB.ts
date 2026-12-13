import openDB from './myDB/openDB.ts'

function requestToPromise<T>(request: IDBRequest<T>): Promise<T> {
    return new Promise((resolve, reject) => {
	request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

function transactionToPromise(tx: IDBTransaction): Promise<void> {
    return new Promise((resolve, reject) => {
	tx.oncomplete = () => { resolve(); }
	tx.onerror = () => { reject(tx.error); }
	tx.onabort = () => { reject(tx.error); }
    });
}

class IndexedDB {
    private db: IDBDatabase | null = null;

    async open(): Promise<void> {
        if (this.db) return;
        this.db = await openDB();
    }

    async saveSoundFont(file: File): Promise<void> {
        if (!this.db) throw new Error("Database is not open");
        const tx = this.db.transaction("soundfonts", "readwrite");
        tx.objectStore("soundfonts").put(file, file.name);
	return transactionToPromise(tx);
    }
    
    async loadSoundFont(): Promise<Array<File>> {
        if (!this.db) throw new Error("Database is not open");
	const tx = this.db.transaction("soundfonts", "readonly");
	return requestToPromise(tx.objectStore("soundfonts").getAll());
    }
    
    async saveMidi(file: File): Promise<void> {
        if (!this.db) throw new Error("Database is not open");
        const tx = this.db.transaction("midis", "readwrite");
        tx.objectStore("midis").put(file, file.name);
	return transactionToPromise(tx);
    }

    async loadMidi(): Promise<[IDBValidKey[], File[]]> {
        if (!this.db) throw new Error("Database is not open");
	const tx = this.db.transaction("midis", "readonly");
	return Promise.all([
	    requestToPromise(tx.objectStore("midis").getAllKeys()),
	    requestToPromise(tx.objectStore("midis").getAll()),
	]);
    }
    
    close(): void {
        this.db?.close();
        this.db = null;
    }
}

const myDB = new IndexedDB();
await myDB.open();

export default myDB;

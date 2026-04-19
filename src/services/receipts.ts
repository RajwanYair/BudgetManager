/**
 * Receipt capture service — camera image capture + IndexedDB storage.
 * For v1.4.0: capture, store, retrieve, delete receipt images.
 * No OCR in v1 — stores raw image blobs.
 */

const IDB_NAME = 'BudgetManagerReceipts';
const IDB_STORE = 'receipts';
const IDB_VERSION = 1;

export interface ReceiptRecord {
    id: string;
    transactionId: string;
    blob: Blob;
    mimeType: string;
    size: number;
    capturedAt: number;
}

/** Open the receipts IndexedDB */
function openDB(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
        const req = indexedDB.open(IDB_NAME, IDB_VERSION);
        req.onupgradeneeded = () => {
            const db = req.result;
            if (!db.objectStoreNames.contains(IDB_STORE)) {
                db.createObjectStore(IDB_STORE, { keyPath: 'id' });
            }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
    });
}

/** Capture a receipt image from camera via file input */
export function createCaptureInput(onCapture: (file: File) => void): HTMLInputElement {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.capture = 'environment'; // rear camera
    input.style.display = 'none';
    input.addEventListener('change', () => {
        const file = input.files?.[0];
        if (file) onCapture(file);
        input.remove();
    }, { once: true });
    return input;
}

/** Compress an image to max dimensions and JPEG quality */
export async function compressImage(
    file: File,
    maxWidth = 1200,
    maxHeight = 1200,
    quality = 0.7,
): Promise<Blob> {
    return new Promise((resolve, reject) => {
        const img = new Image();
        const url = URL.createObjectURL(file);
        img.onload = () => {
            URL.revokeObjectURL(url);
            let { width, height } = img;
            if (width > maxWidth || height > maxHeight) {
                const ratio = Math.min(maxWidth / width, maxHeight / height);
                width = Math.round(width * ratio);
                height = Math.round(height * ratio);
            }
            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            if (!ctx) { reject(new Error('No canvas context')); return; }
            ctx.drawImage(img, 0, 0, width, height);
            canvas.toBlob(
                (blob) => blob ? resolve(blob) : reject(new Error('Failed to compress')),
                'image/jpeg',
                quality,
            );
        };
        img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Image load failed')); };
        img.src = url;
    });
}

/** Save a receipt image to IndexedDB */
export async function saveReceipt(transactionId: string, blob: Blob): Promise<string> {
    const id = crypto.randomUUID();
    const record: ReceiptRecord = {
        id,
        transactionId,
        blob,
        mimeType: blob.type,
        size: blob.size,
        capturedAt: Date.now(),
    };
    const db = await openDB();
    return new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).put(record);
        tx.oncomplete = () => resolve(id);
        tx.onerror = () => reject(tx.error);
    });
}

/** Get a receipt by ID */
export async function getReceipt(id: string): Promise<ReceiptRecord | null> {
    const db = await openDB();
    return new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, 'readonly');
        const req = tx.objectStore(IDB_STORE).get(id);
        req.onsuccess = () => resolve(req.result as ReceiptRecord | null ?? null);
        req.onerror = () => reject(req.error);
    });
}

/** Get receipt by transaction ID */
export async function getReceiptByTransaction(transactionId: string): Promise<ReceiptRecord | null> {
    const db = await openDB();
    return new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, 'readonly');
        const store = tx.objectStore(IDB_STORE);
        const req = store.openCursor();
        let found: ReceiptRecord | null = null;
        req.onsuccess = () => {
            const cursor = req.result;
            if (cursor) {
                const record = cursor.value as ReceiptRecord;
                if (record.transactionId === transactionId) {
                    found = record;
                } else {
                    cursor.continue();
                    return;
                }
            }
            resolve(found);
        };
        req.onerror = () => reject(req.error);
    });
}

/** Delete a receipt by ID */
export async function deleteReceipt(id: string): Promise<void> {
    const db = await openDB();
    return new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).delete(id);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
    });
}

/** Delete all receipts for a transaction */
export async function deleteReceiptsByTransaction(transactionId: string): Promise<void> {
    const db = await openDB();
    return new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, 'readwrite');
        const store = tx.objectStore(IDB_STORE);
        const req = store.openCursor();
        req.onsuccess = () => {
            const cursor = req.result;
            if (cursor) {
                const record = cursor.value as ReceiptRecord;
                if (record.transactionId === transactionId) {
                    cursor.delete();
                }
                cursor.continue();
            }
        };
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
    });
}

/** Create an object URL for a receipt blob (must be revoked after use) */
export function createReceiptUrl(blob: Blob): string {
    return URL.createObjectURL(blob);
}

/** Get total storage used by receipts */
export async function getStorageUsed(): Promise<number> {
    const db = await openDB();
    return new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, 'readonly');
        const store = tx.objectStore(IDB_STORE);
        const req = store.openCursor();
        let total = 0;
        req.onsuccess = () => {
            const cursor = req.result;
            if (cursor) {
                total += (cursor.value as ReceiptRecord).size;
                cursor.continue();
            } else {
                resolve(total);
            }
        };
        req.onerror = () => reject(req.error);
    });
}

/** Format bytes to human readable */
export function formatBytes(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

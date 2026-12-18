import { File, Paths } from 'expo-file-system';
import { Platform } from 'react-native';

const recordingKey = 'whole-person-pilot-snapshot';

export async function saveRecording(uri: string) {
  if (Platform.OS !== 'web') {
    const source = new File(uri);
    const destination = new File(Paths.document, source.name);
    source.copy(destination);
    return destination.uri;
  }

  const blob = await fetch(uri).then((response) => response.blob());
  await useVoiceStore('readwrite', (store) => store.put(blob, recordingKey));
}

export async function getRecording(nativeUri?: string) {
  if (Platform.OS !== 'web') return nativeUri && new File(nativeUri).exists ? nativeUri : null;
  const blob = await useVoiceStore<Blob | undefined>('readonly', (store) => store.get(recordingKey));
  return blob ? URL.createObjectURL(blob) : null;
}

export async function removeRecording(nativeUri?: string) {
  if (Platform.OS === 'web') {
    await useVoiceStore('readwrite', (store) => store.delete(recordingKey));
  } else if (nativeUri) {
    const file = new File(nativeUri);
    if (file.exists) file.delete();
  }
}

async function useVoiceStore<T>(mode: IDBTransactionMode, request: (store: IDBObjectStore) => IDBRequest<T>) {
  const db = await new Promise<IDBDatabase>((resolve, reject) => {
    const open = indexedDB.open('whole-person-pilot-voice', 1);
    open.onupgradeneeded = () => { open.result.createObjectStore('recordings'); };
    open.onsuccess = () => resolve(open.result);
    open.onerror = () => reject(open.error);
  });

  try {
    return await new Promise<T>((resolve, reject) => {
      const transaction = db.transaction('recordings', mode);
      const operation = request(transaction.objectStore('recordings'));
      transaction.oncomplete = () => resolve(operation.result);
      transaction.onabort = () => reject(transaction.error);
    });
  } finally {
    db.close();
  }
}

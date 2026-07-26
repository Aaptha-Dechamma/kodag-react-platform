import { initializeApp } from 'firebase/app';
import { 
  getFirestore, 
  collection, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  setDoc,
  Firestore 
} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: (import.meta as any).env.VITE_FIREBASE_API_KEY || "",
  authDomain: (import.meta as any).env.VITE_FIREBASE_AUTH_DOMAIN || "",
  projectId: (import.meta as any).env.VITE_FIREBASE_PROJECT_ID || "",
  storageBucket: (import.meta as any).env.VITE_FIREBASE_STORAGE_BUCKET || "",
  messagingSenderId: (import.meta as any).env.VITE_FIREBASE_MESSAGING_SENDER_ID || "",
  appId: (import.meta as any).env.VITE_FIREBASE_APP_ID || ""
};

// Check if credentials are valid and non-empty
const hasRealConfig = 
  firebaseConfig.apiKey && 
  firebaseConfig.apiKey !== "YOUR_API_KEY" && 
  firebaseConfig.projectId;

export const isFirebaseMock = !hasRealConfig;

let realDb: Firestore | null = null;

if (!isFirebaseMock) {
  try {
    const app = initializeApp(firebaseConfig);
    realDb = getFirestore(app);
    console.log("KODAG: Connected successfully to real Cloud Firebase Firestore!");
  } catch (err) {
    console.error("KODAG: Failed to initialize real Firebase SDK. Falling back to Mock mode:", err);
  }
}

// In-Memory / LocalStorage Mock DB helper for Offline Sandbox Mode
class LocalMockFirestore {
  private getStorage(colName: string): any[] {
    const data = localStorage.getItem(`kodag_fs_${colName}`);
    return data ? JSON.parse(data) : [];
  }

  private setStorage(colName: string, data: any[]) {
    localStorage.setItem(`kodag_fs_${colName}`, JSON.stringify(data));
  }

  async getCollection(colName: string): Promise<any[]> {
    if (!isFirebaseMock && realDb) {
      // Fetch from real Firestore cloud
      const ref = collection(realDb, colName);
      const snap = await getDocs(ref);
      return snap.docs.map(d => ({ id: d.id, ...d.data() }));
    }
    return this.getStorage(colName);
  }

  async addDocument(colName: string, document: any): Promise<any> {
    if (!isFirebaseMock && realDb) {
      // Add to real Firestore cloud
      const ref = collection(realDb, colName);
      const res = await addDoc(ref, document);
      return { id: res.id, ...document };
    }
    const list = this.getStorage(colName);
    const newDoc = { id: document.id || `${colName}-${Date.now()}`, ...document };
    list.push(newDoc);
    this.setStorage(colName, list);
    return newDoc;
  }

  async updateDocument(colName: string, id: string, document: any): Promise<void> {
    if (!isFirebaseMock && realDb) {
      // Update in real Firestore cloud
      const ref = doc(realDb, colName, id);
      await setDoc(ref, document, { merge: true });
      return;
    }
    let list = this.getStorage(colName);
    list = list.map(item => item.id === id ? { ...item, ...document } : item);
    this.setStorage(colName, list);
  }

  async deleteDocument(colName: string, id: string): Promise<void> {
    if (!isFirebaseMock && realDb) {
      // Delete from real Firestore cloud
      const ref = doc(realDb, colName, id);
      await deleteDoc(ref);
      return;
    }
    let list = this.getStorage(colName);
    list = list.filter(item => item.id !== id);
    this.setStorage(colName, list);
  }

  async setCollection(colName: string, data: any[]): Promise<void> {
    if (!isFirebaseMock && realDb) {
      // Batch set collections to Firestore
      for (const item of data) {
        const itemCopy = { ...item };
        const id = itemCopy.id;
        delete itemCopy.id;
        const ref = doc(realDb, colName, id);
        await setDoc(ref, itemCopy, { merge: true });
      }
      return;
    }
    this.setStorage(colName, data);
  }
}

export const mockDb = new LocalMockFirestore();
export const config = firebaseConfig;
export { realDb };

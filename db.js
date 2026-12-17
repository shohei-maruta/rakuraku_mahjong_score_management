// Firebase (Firestore + 匿名ログイン) への接続部分。
// アプリ本体 (index.html) は doc(path).get / set / onSnapshot だけを使います。
import { initializeApp } from 'https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js';
import { getAuth, signInAnonymously } from 'https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js';
import { getFirestore, doc as fsDoc, getDoc, setDoc, onSnapshot } from 'https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js';
import { firebaseConfig } from './firebase-config.js';

const wrap = s => ({ exists: s.exists(), data: () => s.data(), metadata: s.metadata });

export async function openDb() {
  if (!firebaseConfig.apiKey || firebaseConfig.apiKey.startsWith('YOUR_')) throw new Error('config');
  const app = initializeApp(firebaseConfig);
  await signInAnonymously(getAuth(app));
  const fs = getFirestore(app);
  return {
    doc(path) {
      const ref = fsDoc(fs, path);
      return {
        get: async () => wrap(await getDoc(ref)),
        set: data => setDoc(ref, data),
        onSnapshot: (next, error) => onSnapshot(ref, s => next(wrap(s)), error),
      };
    },
  };
}

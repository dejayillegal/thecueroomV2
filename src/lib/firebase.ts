import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  "projectId": "thecueroom-ai",
  "appId": "1:626290258024:web:2f906fbf59b711ef2a8bdd",
  "storageBucket": "thecueroom-ai.firebasestorage.app",
  "apiKey": "AIzaSyB1xlDlNFPSZZNBUmiDq8wgnH3OSB8y-uw",
  "authDomain": "thecueroom-ai.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "626290258024"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };

    
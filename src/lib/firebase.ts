import { initializeAuth } from 'firebase/auth';
import { persistence } from './authPersistence';
import { initializeApp } from "firebase/app";
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyA-s9kbmQ9_29fntp40CCQ1y5___pY7ACc",
  authDomain: "iwamad-chat-3edc8.firebaseapp.com",
  databaseURL: "https://iwamad-chat-3edc8-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "iwamad-chat-3edc8",
  storageBucket: "iwamad-chat-3edc8.firebasestorage.app",
  messagingSenderId: "583033501736",
  appId: "1:583033501736:web:26129cc7905b0b46c65d1d"
};

export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = initializeAuth(app, { persistence });
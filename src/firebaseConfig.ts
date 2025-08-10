// src/firebase.js
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyAk1aqC-S8Ms3gCqUAf1aIbSrneJ_1QMwc",
  authDomain: "amaranoc-tailwind-d63d6.firebaseapp.com",
  databaseURL: "https://amaranoc-tailwind-d63d6-default-rtdb.firebaseio.com",
  projectId: "amaranoc-tailwind-d63d6",
  storageBucket: "amaranoc-tailwind-d63d6.firebasestorage.app",
  messagingSenderId: "291351159852",
  appId: "1:291351159852:web:921ebe3a1bf20d539f1d89",
  measurementId: "G-NSP3FN1RSK"
};
const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);

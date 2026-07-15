// Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";

import {
  getDatabase,
  ref,
  onValue
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-database.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCejAz8tZy1LhMIXlI8c2Bbb2FE_XQ7IsI",
  authDomain: "bloomos-72a9d.firebaseapp.com",
  databaseURL: "https://bloomos-72a9d-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "bloomos-72a9d",
  storageBucket: "bloomos-72a9d.firebasestorage.app",
  messagingSenderId: "371501894331",
  appId: "1:371501894331:web:0d8a9078b72d2b2247779e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getDatabase(app);

export { db, ref, onValue };
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyAnW8f6ctaFoonvdDgou9wzc85bjOfoSQc",
  authDomain: "sap-poll.firebaseapp.com",
  databaseURL: "https://sap-poll-default-rtdb.firebaseio.com",
  projectId: "sap-poll",
  storageBucket: "sap-poll.firebasestorage.app",
  messagingSenderId: "35124943695",
  appId: "1:35124943695:web:3ea6e578b0631c5ecec33a",
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
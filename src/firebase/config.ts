// ─────────────────────────────────────────────
// Firebase configuration & initialisation
// ─────────────────────────────────────────────
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBZq9PTpGuP9Y_kAGwOiu0VTdOekArjed4",
  authDomain: "mental-health-tracker-fa455.firebaseapp.com",
  projectId: "mental-health-tracker-fa455",
  storageBucket: "mental-health-tracker-fa455.firebasestorage.app",
  messagingSenderId: "314508289724",
  appId: "1:314508289724:web:f408eb88133f47da2692b9",
  measurementId: "G-LJ3X89WW4J",
};

// Initialise Firebase once for the entire app
const app = initializeApp(firebaseConfig);

// Firebase Authentication instance
export const auth = getAuth(app);

// Google OAuth provider (used in the "Continue with Google" button)
export const googleProvider = new GoogleAuthProvider();

// Firestore database instance
export const db = getFirestore(app);

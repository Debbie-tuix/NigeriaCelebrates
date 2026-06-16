import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBdwL4msQFmYFPDDrWZ7SyHCWCE1cQUyw8",
  authDomain: "nigeria-celebrates-70605.firebaseapp.com",
  projectId: "nigeria-celebrates-70605",
  storageBucket: "nigeria-celebrates-70605.firebasestorage.app",
  messagingSenderId: "721059859045",
  appId: "1:721059859045:web:35235f79130f91cfeb148c",
};

// Initialize Firebase app instance
const app = initializeApp(firebaseConfig);

// Export instances to use across your pages/components
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

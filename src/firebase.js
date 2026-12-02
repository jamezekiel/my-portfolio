import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA0nqIA6900BNHUi8hNsyG19HRrGImfaGY",
  authDomain: "my-web-portfolio-48385.firebaseapp.com",
  projectId: "my-web-portfolio-48385",
  storageBucket: "my-web-portfolio-48385.firebasestorage.app",
  messagingSenderId: "714003381798",
  appId: "1:714003381798:web:a4d68556545caf515ef0e7",
  measurementId: "G-36V9N2E7SB"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAypxchZ1rejcjyz_onqDup7disWVFTWVM",
  authDomain: "foodapp-9c1e8.firebaseapp.com",
  projectId: "foodapp-9c1e8",
  storageBucket: "foodapp-9c1e8.firebasestorage.app",
  messagingSenderId: "476672686162",
  appId: "1:476672686162:web:30714bc7cdc3293e10078b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
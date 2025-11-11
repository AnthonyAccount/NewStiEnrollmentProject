import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// ==================================================================
// TODO: Replace with your web app's Firebase configuration.
// You can find this in your Firebase project settings.
// For security, it is STRONGLY recommended to use environment variables
// to store these sensitive keys in a real application.
// ==================================================================
const firebaseConfig = {
  apiKey: "AIzaSyDmPk8Wwawhj6cs_Z8Oau1UNw2rE0Eq5Vk",
  authDomain: "stienrollment-2deb9.firebaseapp.com",
  projectId: "stienrollment-2deb9",
  storageBucket: "stienrollment-2deb9.firebasestorage.app",
  messagingSenderId: "595157590789",
  appId: "1:595157590789:web:d67b4a5f5ed6f8ea834d6c",
  measurementId: "G-2PFM8M5TH3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

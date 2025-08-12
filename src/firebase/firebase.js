// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCuUhUe2UR4la4SXBWMvZW0vMJBuL_csm4",
  authDomain: "student-dashboard-69bbb.firebaseapp.com",
  projectId: "student-dashboard-69bbb",
  storageBucket: "student-dashboard-69bbb.firebasestorage.app",
  messagingSenderId: "1061235872236",
  appId: "1:1061235872236:web:71018128eefb99d33ef0c9",
  measurementId: "G-C5S28MVGF9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const analytics = getAnalytics(app);
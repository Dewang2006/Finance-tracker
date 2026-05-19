// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCmDiYdsqKR1a5qYOb5R8_v38ZHrdAo3rw",
  authDomain: "finance-tracker-61d4e.firebaseapp.com",
  projectId: "finance-tracker-61d4e",
  storageBucket: "finance-tracker-61d4e.firebasestorage.app",
  messagingSenderId: "900432625062",
  appId: "1:900432625062:web:50499a3a1c535786dce367",
  measurementId: "G-YNVPC34H7T"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
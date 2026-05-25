// firebase.js

import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBak5QE06Aj0s1s_x3jeMyXuGz9D5Jsho8",
  authDomain: "finance-tracker-69328.firebaseapp.com",
  projectId: "finance-tracker-69328",
  storageBucket: "finance-tracker-69328.firebasestorage.app",
  messagingSenderId: "293510089165",
  appId: "1:293510089165:web:90e4cf63869480e1f29c84",
  measurementId: "G-6N5BNNYHQD"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

const analytics = getAnalytics(app);

export default app;
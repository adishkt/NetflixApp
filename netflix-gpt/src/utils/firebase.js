// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC1fZ1tNMS6yrQ8pZVbupA3TATBix8nsbk",
  authDomain: "netflixgpt-ab85b.firebaseapp.com",
  projectId: "netflixgpt-ab85b",
  storageBucket: "netflixgpt-ab85b.firebasestorage.app",
  messagingSenderId: "64366525787",
  appId: "1:64366525787:web:8478456ce35e54578d2e7e",
  measurementId: "G-KQQMJN36QQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

      
export const auth = getAuth();

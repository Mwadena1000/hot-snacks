// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: process.env.APIKEY,
  authDomain: "restaurant-ordering-syst-43354.firebaseapp.com",
  projectId: "restaurant-ordering-syst-43354",
  storageBucket: "restaurant-ordering-syst-43354.firebasestorage.app",
  messagingSenderId: "271182292314",
  appId: "1:271182292314:web:758e0d0bc4d2b7f226bf63",
  measurementId: "G-KK5CJ3CSPL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
import { getAuth } from 'firebase/auth'
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCuoGwhmw_VxeEKHy5cuV0oSuviUKEHFDE",
  authDomain: "little-things-90440.firebaseapp.com",
  projectId: "little-things-90440",
  storageBucket: "little-things-90440.firebasestorage.app",
  messagingSenderId: "846543827220",
  appId: "1:846543827220:web:4dbec93b700999fe551201"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app)
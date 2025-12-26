// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth'
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDXSgnasW6YZ6rINKmqH2N8TWoF1D7OkMU",
  authDomain: "astro-auth-69e25.firebaseapp.com",
  projectId: "astro-auth-69e25",
  storageBucket: "astro-auth-69e25.firebasestorage.app",
  messagingSenderId: "40609516840",
  appId: "1:40609516840:web:ad2da3e73d0eadc305d41d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
auth.languageCode = 'es'

export const firebase = {
    app,
    auth,
}
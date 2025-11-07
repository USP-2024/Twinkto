// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAC03I8WVFZXyyP2jPYPOMFd2JLZmdFIl4",
  authDomain: "twinkto-app.firebaseapp.com",
  projectId: "twinkto-app",
  storageBucket: "twinkto-app.firebasestorage.app",
  messagingSenderId: "1037242432053",
  appId: "1:1037242432053:web:05292e2ddf53b92101cf7c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);


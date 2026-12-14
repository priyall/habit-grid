// Replace this whole block with the one Firebase shows you (keep the word "export").
// export const firebaseConfig = {
//   apiKey: "PASTE_HERE",
//   authDomain: "PASTE_HERE",
//   projectId: "PASTE_HERE",
//   appId: "PASTE_HERE"
// };
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA159C0_v_R5Pd_Wyqy9NvFTkUwXDgs3lY",
  authDomain: "food-log-8db56.firebaseapp.com",
  projectId: "food-log-8db56",
  storageBucket: "food-log-8db56.firebasestorage.app",
  messagingSenderId: "352446758208",
  appId: "1:352446758208:web:149b92d2aca797d49e0ea5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
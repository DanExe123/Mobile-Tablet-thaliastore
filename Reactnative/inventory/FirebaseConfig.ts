import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCtlWS6B7XqqL6WQzHSsDmB93qUOA_f97s",
  authDomain: "inventorystore-74625.firebaseapp.com",
  projectId: "inventorystore-74625",
  storageBucket: "inventorystore-74625.firebasestorage.app",
  messagingSenderId: "418914944607",
  appId: "1:418914944607:web:a79ca751bfd46aaca63dea",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC7Mpl94P6bpgnBKlZdsx2W6BGMa4vuEgc",
  authDomain: "honeybrick-cafe.firebaseapp.com",
  projectId: "honeybrick-cafe",
  storageBucket: "honeybrick-cafe.firebasestorage.app",
  messagingSenderId: "243736351771",
  appId: "1:243736351771:web:14af76c4a585e1bc8f94be",
  measurementId: "G-SB21RN7BCG"
};
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBBjia7tBjn1tYd14OO0ji1IeJucG7TsOc",
  authDomain: "start-up-af35c.firebaseapp.com",
  projectId: "start-up-af35c",
  storageBucket: "start-up-af35c.firebasestorage.app",
  messagingSenderId: "310407662053",
  appId: "1:310407662053:web:ae99cd84d5ae7164d3c70c"
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };

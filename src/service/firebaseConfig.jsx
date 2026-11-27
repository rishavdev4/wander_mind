import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCdKnze61WKeHykvXlknqEtLKfB-USQ1zA",
  authDomain: "safarnama-bce17.firebaseapp.com",
  projectId: "safarnama-bce17",
  storageBucket: "safarnama-bce17.firebasestorage.app",
  messagingSenderId: "1082554182840",
  appId: "1:1082554182840:web:af3dab12816b46b023584d",
  measurementId: "G-8SRW877B5Y"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

export default app;
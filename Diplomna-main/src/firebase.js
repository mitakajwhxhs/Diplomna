import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDBc905_rfxqhuIpKpoCRCk8RKYLFyCXew",
  authDomain: "medlink-53614.firebaseapp.com",
  projectId: "medlink-53614",
  storageBucket: "medlink-53614.firebasestorage.app",
  messagingSenderId: "154190233820",
  appId: "1:154190233820:web:1e3a198a8ea96f2945b419",
  measurementId: "G-8GS35877DF"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

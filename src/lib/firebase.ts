import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDYykFqpWiCpeMQx893TugWbKE6mps4_V4",
  authDomain: "compass-50641.firebaseapp.com",
  projectId: "compass-50641",
  storageBucket: "compass-50641.firebasestorage.app",
  messagingSenderId: "975444675339",
  appId: "1:975444675339:web:315ea5bf44c9155232300e",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
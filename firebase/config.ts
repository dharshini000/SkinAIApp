import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDeBtLPIZ0rjWQMQ9bA215vZbF-SHHlk6Q",
  authDomain: "skinaiapp-3d10b.firebaseapp.com",
  projectId: "skinaiapp-3d10b",
  storageBucket: "skinaiapp-3d10b.firebasestorage.app",
  messagingSenderId: "484966860380",
  appId: "1:484966860380:web:29437d960dcfc057570899",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
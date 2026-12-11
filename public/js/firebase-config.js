import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAf8iJth8WiWAVa4tE3Isjm8KPDJk0nTek",
  authDomain: "cafeteria-universidad.firebaseapp.com",
  projectId: "cafeteria-universidad",
  storageBucket: "cafeteria-universidad.firebasestorage.app",
  messagingSenderId: "1085859656149",
  appId: "1:1085859656149:web:f841142ee9613da4fa4d5c"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export const CLOUDINARY_CONFIG = {
  cloudName: "gxfh58o1",
  uploadPreset: "huellas_unsigned",
  uploadUrl: "https://api.cloudinary.com/v1_1/gxfh58o1/image/upload"
};
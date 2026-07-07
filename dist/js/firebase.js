import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-storage.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-analytics.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCuJcMITJnoWckhMB92x5X2WGrtp5uS-TM",
  authDomain: "careersphere-9fce1.firebaseapp.com",
  projectId: "careersphere-9fce1",
  storageBucket: "careersphere-9fce1.firebasestorage.app",
  messagingSenderId: "192036768818",
  appId: "1:192036768818:web:8ff3e365c0de5ff3b6c02b",
  measurementId: "G-STPT1J16CF"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const storage = getStorage(app);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { auth, storage, analytics, db };

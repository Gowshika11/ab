import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import { getAuth }
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import { getFirestore }
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBXoH-XQYxsw24ypdfLTdQLHmVOu69zzZ8",
  authDomain: "careerpath-26.firebaseapp.com",
  projectId: "careerpath-26",
  storageBucket: "careerpath-26.firebasestorage.app",
  messagingSenderId: "812574225806",
  appId: "1:812574225806:web:d9abce5edde90d017420df"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app)
import { initializeApp } from "firebase/app";

import {
  getAuth
} from "firebase/auth";

import {
  getFirestore
} from "firebase/firestore";

import {
  getStorage
} from "firebase/storage";

const firebaseConfig = {

  apiKey: "AIzaSyAaxQrNXapQfEpTF1ZSTFrskWI8itxnZrI",

  authDomain: "chiran-abb16.firebaseapp.com",

  projectId: "chiran-abb16",

  storageBucket: "chiran-abb16.firebasestorage.app",

  messagingSenderId: "958962891044",

  appId: "1:958962891044:web:01cde7c99b00a407729bb1",

  measurementId: "G-61FW1NQVVH"

};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);

export const storage = getStorage(app);
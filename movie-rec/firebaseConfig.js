// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD1oh-QTHy91kxe8nQXNRKOdwnmuHRDfY4",
  authDomain: "this-is-fine-web-app-finale.firebaseapp.com",
  projectId: "this-is-fine-web-app-finale",
  storageBucket: "this-is-fine-web-app-finale.firebasestorage.app",
  messagingSenderId: "525456613533",
  appId: "1:525456613533:web:3f15ba92246c002303b474",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export class DatabaseName {
  static FAVORITES = "favorites";
  static BLACKLIST = "blacklist";
}

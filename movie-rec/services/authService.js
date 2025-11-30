import { signInWithPopup, GoogleAuthProvider, signOut } from "firebase/auth";
import { auth } from "../firebaseConfig";

export function login() {
  return signInWithPopup(auth, new GoogleAuthProvider());
}

export function logout() {
  return signOut(auth);
}

export function isLoggedIn() {
  return !!auth.currentUser;
}

export function loggedInUserId() {
  return auth.currentUser?.uid ?? null;
}

export function loggedInUserDisplayName() {
  return auth.currentUser?.displayName ?? "Guest";
}

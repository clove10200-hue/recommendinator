import { signInWithPopup, GoogleAuthProvider, signOut, signInWithRedirect } from "firebase/auth";
import { useEffect, useState } from "react";
import { auth } from "../firebaseConfig";

export function login() {
  // return signInWithRedirect(auth, new GoogleAuthProvider());
  return signInWithPopup(auth, new GoogleAuthProvider());
}

export function logout() {
  return signOut(auth);
}

export function isLoggedIn() {
  const user = useAuthentication();
  if (!user) return false;
  return true;
}

export function loggedInUserId() {
  return auth.currentUser?.uid ?? null;
}

export function loggedInUserDisplayName() {
  return auth.currentUser?.displayName ?? "Guest";
}

export function useAuthentication() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    return auth.onAuthStateChanged((user) => {
      user ? setUser(user) : setUser(null);
    });
  }, []);

  return user;
}

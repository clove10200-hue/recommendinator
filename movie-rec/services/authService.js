import { useState, useEffect } from "react";
import { signInWithPopup, GoogleAuthProvider, signOut, onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebaseConfig";

export function login() {
  return signInWithPopup(auth, new GoogleAuthProvider());
}

export function logout() {
  return signOut(auth);
}

export function loggedInUserId(){
  onAuthStateChanged(auth, (user) => {
    if(user){
      const user_id = user.uid
      console.log("user in service", user_id)
      return user_id
    }else{
    console.log("User not logged in.")
  }
  })
}

export function loggedInUserDisplayName() {
  return auth.currentUser.displayName;
}

export function useAuthentication() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    return auth.onAuthStateChanged((user) => {
      user ? setUser(user) : setUser(null)
    })
  }, []);

  return user;
}
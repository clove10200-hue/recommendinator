import {
  login, logout,
  loggedInUserDisplayName
} from "../../services/authService";
import { useAuthentication } from "../../services/authService";

export function SignIn() {
  return <button onClick={login}>Sign In</button>;
}

export function SignOut() {
  return <div style={{
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    background: "transparent",
  }}>
    Hello, {loggedInUserDisplayName()}
    <button onClick={logout}>Sign Out</button>
  </div>
}

export function AuthButtons() {
  const user = useAuthentication();
  return user ? <SignOut /> : <SignIn />;
}
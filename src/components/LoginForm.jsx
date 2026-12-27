import { useState } from "react";
import { useUser } from "../context/UserContext";
import Box from "./Box";

export default function LoginForm() {
  const { user, login, logout } = useUser();
  const [name, setName] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    login(name.trim());
    setName("");
  };

  return (
    <Box name="LoginForm" uses={["useUser()"]}>
      {user ? (
        <div className="row">
          <span>
            Signed in as <strong>{user.name}</strong>
          </span>
          <button className="ghost" onClick={logout}>Log out</button>
        </div>
      ) : (
        <form className="row" onSubmit={submit}>
          <input
            placeholder="Type a name to sign in"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-label="Name"
          />
          <button disabled={!name.trim()}>Sign in</button>
        </form>
      )}
    </Box>
  );
}

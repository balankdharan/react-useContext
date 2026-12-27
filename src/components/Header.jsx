import { useUser } from "../context/UserContext";
import Box from "./Box";
import ThemeToggle from "./ThemeToggle";

function UserBadge() {
  const { user } = useUser();
  return (
    <Box name="UserBadge" uses={["useUser()"]}>
      <div className="row">
        <span className="avatar" aria-hidden="true">
          {user ? user.name.charAt(0).toUpperCase() : "?"}
        </span>
        <span>{user ? user.name : "Guest"}</span>
      </div>
    </Box>
  );
}

export default function Header() {
  return (
    <Box name="Header">
      <div className="row wrap">
        <UserBadge />
        <ThemeToggle />
      </div>
    </Box>
  );
}

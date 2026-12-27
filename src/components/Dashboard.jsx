import { useTheme } from "../context/ThemeContext";
import { useUser } from "../context/UserContext";
import Box from "./Box";

// Four levels down from App, and still no props passed in.
function Greeting() {
  const { user } = useUser();
  const { theme } = useTheme();

  return (
    <Box name="Greeting" uses={["useUser()", "useTheme()"]}>
      <p className="greeting">
        {user ? `Hello, ${user.name}!` : "Hello, guest!"}{" "}
        <span className="muted">You're using the {theme} theme.</span>
      </p>
      {user && <p className="muted small">Signed in on {user.joined}</p>}
    </Box>
  );
}

function Card() {
  return (
    <Box name="Card">
      <Greeting />
    </Box>
  );
}

export default function Dashboard() {
  return (
    <Box name="Dashboard">
      <Card />
    </Box>
  );
}

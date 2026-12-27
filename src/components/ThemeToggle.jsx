import { useTheme } from "../context/ThemeContext";
import Box from "./Box";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Box name="ThemeToggle" uses={["useTheme()"]}>
      <button onClick={toggleTheme}>
        Switch to {theme === "light" ? "dark" : "light"} mode
      </button>
    </Box>
  );
}

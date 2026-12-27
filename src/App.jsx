import Box from "./components/Box";
import Header from "./components/Header";
import LoginForm from "./components/LoginForm";
import Dashboard from "./components/Dashboard";
import Explainer from "./components/Explainer";

export default function App() {
  return (
    <div className="page">
      <h1>useContext in a nutshell</h1>
      <p className="muted intro">
        Two contexts, <code>ThemeContext</code> and <code>UserContext</code>, wrap this app. Sign in
        or switch the theme and watch every highlighted component update. None of them receive
        props: they read the value straight from context.
      </p>

      <div className="legend">
        <span><i className="swatch plain" /> component that only renders children</span>
        <span><i className="swatch reads" /> component that reads a context</span>
      </div>

      <Box name="App">
        <Header />
        <LoginForm />
        <Dashboard />
      </Box>

      <Explainer />
    </div>
  );
}

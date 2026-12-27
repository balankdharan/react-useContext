# useContext in a nutshell

A small React app I built to explain the `useContext` hook. Two contexts wrap the app, one for the theme and one for the signed-in user. The page draws every component as a box, so you can see which components read a context and that none of them get props passed down.

Built with React and Vite. Plain JavaScript, no TypeScript, no other libraries.

## Screenshots

| Light, signed out | Dark, signed in |
|:---:|:---:|
| <img src="image1.jpg" width="420" alt="Component tree in light mode with a guest user"> | <img src="image2.jpg" width="420" alt="Component tree in dark mode after signing in as Alex"> |

<img src="image3.jpg" width="640" alt="Prop drilling compared with useContext">

## The problem: prop drilling

Without context, data has to be passed through every component on the way down, even the ones that don't use it:

```jsx
function App() {
  const [user, setUser] = useState(null);
  return <Dashboard user={user} />;
}
function Dashboard({ user }) { return <Card user={user} />; }    // doesn't use it
function Card({ user }) { return <Greeting user={user} />; }     // doesn't use it
function Greeting({ user }) { return <p>Hello, {user.name}</p>; }
```

## The fix: context

Context lets a parent share a value with everything below it. Any component can then read it directly.

**1. Create a context and a Provider** ([src/context/UserContext.jsx](src/context/UserContext.jsx)):

```jsx
const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const login = (name) => setUser({ name });
  const logout = () => setUser(null);

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}

// A small hook, so components don't need the context object itself
export function useUser() {
  const value = useContext(UserContext);
  if (!value) throw new Error("useUser must be used inside <UserProvider>");
  return value;
}
```

**2. Wrap the app once** ([src/main.jsx](src/main.jsx)):

```jsx
<ThemeProvider>
  <UserProvider>
    <App />
  </UserProvider>
</ThemeProvider>
```

**3. Read it where you need it** ([src/components/Dashboard.jsx](src/components/Dashboard.jsx)):

```jsx
function Greeting() {
  const { user } = useUser();
  const { theme } = useTheme();
  return <p>Hello, {user ? user.name : "guest"}! You're using the {theme} theme.</p>;
}
```

`Dashboard` and `Card` in between don't know anything about the user.

## What the page shows

- **Dashed boxes** are components that only render their children.
- **Solid, highlighted boxes** read a context; the badge says which hook they call.
- **Sign in** with any name in `LoginForm`. `UserBadge` in the header and `Greeting` deep inside `Dashboard → Card` both update at once.
- **Switch the theme** in `ThemeToggle`. The whole page changes colour, and `Greeting` shows the new theme name. The theme is saved in `localStorage`, so it stays after a refresh.
- At the bottom, the two code samples compare prop drilling with context side by side.

## When to use context

Context is good for values that many components need and that don't change many times a second: the theme, the signed-in user, the language, settings. Every component that reads a context re-renders when its value changes, so for big, fast-changing app state a store like Redux is usually a better fit (see my [react-redux](https://github.com/balankdharan/react-redux) demo).

## Run it locally

You need Node.js 18 or newer.

```bash
git clone https://github.com/balankdharan/react-useContext.git
cd react-useContext
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

To make a production build: `npm run build` (output goes to `dist/`).

## Project structure

```
src/
  context/
    ThemeContext.jsx   ThemeProvider + useTheme()
    UserContext.jsx    UserProvider + useUser()
  components/
    Box.jsx            the labelled frame around each component
    Header.jsx         UserBadge + ThemeToggle
    ThemeToggle.jsx
    LoginForm.jsx
    Dashboard.jsx      Dashboard → Card → Greeting
    Explainer.jsx      prop drilling vs context code samples
  App.jsx
  main.jsx             wraps the app in both Providers
```

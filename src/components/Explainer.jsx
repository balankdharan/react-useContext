const DRILLING = `function App() {
  const [user, setUser] = useState(null);
  return <Dashboard user={user} />;
}
function Dashboard({ user }) {
  return <Card user={user} />;   // doesn't use it
}
function Card({ user }) {
  return <Greeting user={user} />; // doesn't use it
}
function Greeting({ user }) {
  return <p>Hello, {user.name}</p>;
}`;

const CONTEXT = `const UserContext = createContext(null);

function App() {
  const [user, setUser] = useState(null);
  return (
    <UserContext.Provider value={{ user }}>
      <Dashboard />
    </UserContext.Provider>
  );
}
function Dashboard() { return <Card />; }
function Card() { return <Greeting />; }
function Greeting() {
  const { user } = useContext(UserContext);
  return <p>Hello, {user.name}</p>;
}`;

export default function Explainer() {
  return (
    <section className="explainer">
      <div className="panel">
        <h2>Without context: prop drilling</h2>
        <p className="muted">
          Every component in between has to accept <code>user</code> and pass it on, even if it
          never uses it.
        </p>
        <pre>{DRILLING}</pre>
      </div>
      <div className="panel">
        <h2>With useContext</h2>
        <p className="muted">
          The Provider shares the value once. Only the component that needs it reads it.
        </p>
        <pre>{CONTEXT}</pre>
      </div>
    </section>
  );
}

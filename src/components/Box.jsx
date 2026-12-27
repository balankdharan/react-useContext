// A labelled frame so you can see where each component sits in the tree.
// `uses` lists the contexts this component reads; `props` says what it received.
export default function Box({ name, uses = [], props = "no props", children }) {
  return (
    <div className={`box ${uses.length ? "reads" : ""}`}>
      <div className="box-label">
        <code>{`<${name}>`}</code>
        <span className="props">{props}</span>
        {uses.map((u) => (
          <span key={u} className="badge">{u}</span>
        ))}
      </div>
      {children}
    </div>
  );
}

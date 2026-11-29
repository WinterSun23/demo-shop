/** A shop section, labelled with the flags that control it. */
export function Card({ title, flags, children }: { title: string; flags: string[]; children?: any }) {
  return (
    <section className="card">
      <header>
        <h2>{title}</h2>
        <span>
          {flags.map((f) => (
            <code key={f}>{f}</code>
          ))}
        </span>
      </header>
      {children}
    </section>
  );
}

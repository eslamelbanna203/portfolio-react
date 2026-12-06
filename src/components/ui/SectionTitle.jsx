export default function SectionTitle({ id, children }) {
  return (
    <div className="section__head text-center">
      <h2 id={id} className="section__title">
        {children}
      </h2>
      <span className="section__line" aria-hidden="true" />
    </div>
  );
}

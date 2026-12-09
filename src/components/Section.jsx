export default function Section({ id, className = '', children }) {
  return (
    <section
      id={id}
      className={`section-glow relative min-h-[90vh] px-[8vw] py-[120px] max-[700px]:px-[6vw] max-[700px]:py-[100px] flex flex-col justify-center ${className}`.trim()}
    >
      {children}
    </section>
  );
}

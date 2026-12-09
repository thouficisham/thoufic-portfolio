export default function Section({ id, className = '', children }) {
  return (
    <section
      id={id}
      className={`section-glow relative min-h-[90vh] max-[700px]:min-h-0 px-[8vw] py-[120px] max-[700px]:px-[6vw] max-[700px]:py-[64px] scroll-mt-[84px] max-[700px]:scroll-mt-[96px] flex flex-col justify-center ${className}`.trim()}
    >
      {children}
    </section>
  );
}

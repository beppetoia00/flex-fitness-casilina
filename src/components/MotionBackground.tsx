/** Sfondo in movimento (solo CSS, transform): diagonali inclinate −8° e bagliore rosso. Decorativo. */
export function MotionBackground({ fade = true }: { fade?: boolean }) {
  return (
    <div className="motion-bg" aria-hidden="true">
      <div className="motion-bg__stripes" />
      <div className="motion-bg__glow" />
      <div className="motion-bg__glow motion-bg__glow--b" />
      <div className="motion-bg__swoosh" />
      <div className="motion-bg__swoosh" />
      <div className="motion-bg__swoosh" />
      {fade ? <div className="motion-bg__fade" /> : null}
    </div>
  );
}

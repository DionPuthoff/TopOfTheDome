/**
 * The TOP OF THE DOME wordmark: swashy 70s script in cream, with a teal
 * outline and a deep-teal 3D drop, set at a jaunty angle.
 * Plain text, so it stays crisp at any size and reads to screen readers.
 */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <h1 className={`logo ${className}`} aria-label="Top of the Dome">
      <span className="logo-top" aria-hidden="true">
        Top of the
      </span>
      <span className="logo-dome" aria-hidden="true">
        Dome
      </span>
    </h1>
  );
}

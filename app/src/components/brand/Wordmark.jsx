/**
 * The logo: "hardikajmeriya." — bold "hardik", light "ajmeriya", yellow dot.
 * Plain text in Poppins, so it is crisp at any size and costs no image request.
 * Size it with a text-[..] class from the caller.
 */
export default function Wordmark({ dark = false, className = '' }) {
  return (
    <span
      className={`whitespace-nowrap font-display leading-none tracking-[-0.02em] ${
        dark ? 'text-white' : 'text-coal'
      } ${className}`}
    >
      <span className="font-bold">hardik</span>
      <span className="font-light">ajmeriya</span>
      <span className="font-bold text-sun">.</span>
    </span>
  );
}

export default function Shimmer({ className = "", onDark = false }) {
  return <span aria-hidden="true" className={`shimmer ${onDark ? "shimmer-dark" : ""} block rounded-md ${className}`} />;
}

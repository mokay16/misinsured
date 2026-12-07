import Link from "next/link";

export default function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  return (
    <Link href="/" className={`wordmark wordmark-${size}`} aria-label="MisInsured — home">
      <span className="wm-mis">Mis</span>
      <span className="wm-insured">insured</span>
    </Link>
  );
}

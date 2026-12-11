import Link from "next/link";
import Logo from "./Logo";
import { PHONE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="foot-grid">
        <div className="foot-brand">
          <Logo size="sm" />
          <p>May have been misinsured. Not anymore.</p>
        </div>
        <nav className="foot-col" aria-label="Footer">
          <span className="foot-h">Explore</span>
          <Link href="/about">About</Link>
          <Link href="/how-we-help">How We Help</Link>
          <Link href="/blog">Resources</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/media">Media</Link>
        </nav>
        <div className="foot-col">
          <span className="foot-h">Get in touch</span>
          <a href={`tel:${PHONE.tel}`} className="foot-phone">
            {PHONE.vanity}
            <small>{PHONE.digits}</small>
          </a>
          <Link href="/contact">Contact</Link>
          <Link href="/media-inquiries">Media Inquiries</Link>
          <a href="https://www.youtube.com/@MisInsured" target="_blank" rel="noopener noreferrer">
            YouTube
          </a>
        </div>
        <div className="foot-col">
          <span className="foot-h">Office</span>
          <span>
            1550G Tiburon Blvd., Suite 500
            <br />
            Tiburon, CA 94920
          </span>
          <a href="https://www.defeverlaw.com/" target="_blank" rel="noopener noreferrer">
            DeFever Law &rarr;
          </a>
        </div>
      </div>
      <div className="foot-base">
        <span>&copy; {new Date().getFullYear()} MisInsured, LLC</span>
        <span>This site provides general information, not legal advice.</span>
      </div>
    </footer>
  );
}

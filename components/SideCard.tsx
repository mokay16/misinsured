import Image from "next/image";
import Link from "next/link";
import { PHONE } from "@/lib/site";

/** Sticky "talk to Kathleen" card shown beside long-form content on interior pages. */
export default function SideCard() {
  return (
    <aside className="side-card" aria-label="Talk to Kathleen">
      <div className="sc-photo">
        <Image src="/images/kathleen-smile.jpg" alt="" fill sizes="96px" />
      </div>
      <p className="sc-title">Talk to Kathleen</p>
      <p className="sc-body">A free, no-obligation conversation about your claim and your options.</p>
      <Link href="/contact" className="btn gold">
        Let&rsquo;s talk <span aria-hidden="true">&rarr;</span>
      </Link>
      <a href={`tel:${PHONE.tel}`} className="sc-phone">
        <span className="sc-label">Or call</span>
        {PHONE.vanity}
        <span className="sc-digits">{PHONE.digits}</span>
      </a>
    </aside>
  );
}

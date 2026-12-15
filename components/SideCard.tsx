import Image from "next/image";
import Link from "next/link";
import { PHONE, type NavLink } from "@/lib/site";

/**
 * Sidebar for long-form interior pages: links to the related pages in this section,
 * then the "talk to Kathleen" card. Sticks while the content scrolls.
 */
export default function SideCard({ links, current, title }: { links?: NavLink[]; current?: string; title?: string }) {
  return (
    <div className="side-col">
      {links ? (
        <nav className="side-nav" aria-label={title ?? "In this section"}>
          <p className="sn-title">{title ?? "In this section"}</p>
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={l.href === current ? "page" : undefined}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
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
    </div>
  );
}

import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import ContactForm from "@/components/ContactForm";
import { PHONE, FAX } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact MisInsured for a free analysis of your insurance issue.",
};

export default function ContactPage() {
  return (
    <main>
      <PageHead
        eyebrow="Get In Touch"
        title="Contact"
        lede="Free of charge, no obligation. Tell us what's going on and we'll point you to the right expert."
        photo={{ src: "/images/kathleen-smile.jpg", alt: "Kathleen DeFever smiling", focus: "50% 30%" }}
      />
      <section className="content-sec">
        <div className="contact-grid">
          <ContactForm />
          <div className="info-card">
            <h3>MisInsured, LLC</h3>
            <div className="info-row">
              <span className="k">Address</span>
              <span className="v">
                1550G Tiburon Blvd.
                <br />
                Suite 500
                <br />
                Tiburon, CA 94920
              </span>
            </div>
            <div className="info-row">
              <span className="k">Phone</span>
              <span className="v">
                <a href={`tel:${PHONE.tel}`}>{PHONE.vanity}</a>
                <br />
                {PHONE.digits}
              </span>
            </div>
            <div className="info-row">
              <span className="k">Fax</span>
              <span className="v">{FAX}</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

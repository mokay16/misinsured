import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import SideCard from "@/components/SideCard";
import { HELP_LINKS } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about insurance claims, public adjusters, and insurance attorneys.",
};

const FAQS: { q: string; a: React.ReactNode }[] = [
  {
    q: "Do I need a public adjuster or an attorney?",
    a: (
      <>
        If your problem is a property insurance claim &mdash; your home or business was damaged by a covered event
        &mdash; you may need a public adjuster. Problems with all other types of insurance, or claims and broker
        disputes you can&rsquo;t resolve, are more likely to need a consumer insurance attorney.{" "}
        <Link href="/do-i-need-a-public-insurance-adjuster-or-an-attorney">Walk through the questions &rarr;</Link>
      </>
    ),
  },
  {
    q: "What is a public adjuster, and how is it different from my insurer's adjuster?",
    a: (
      <>
        A public adjuster works only for the policyholder. Don&rsquo;t confuse them with independent adjusters, who are
        hired as contractors by insurance companies, or claims adjusters, who work only for insurance companies.{" "}
        <Link href="/public-adjuster">More on public adjusters &rarr;</Link>
      </>
    ),
  },
  {
    q: "When should I bring in an insurance attorney?",
    a: (
      <>
        When a claim has been denied in bad faith, when a lawsuit may need to be filed, or when your dispute involves a
        type of insurance beyond property &mdash; life, health, disability, auto or liability.{" "}
        <Link href="/consumer-insurance-attorney">More on insurance attorneys &rarr;</Link>
      </>
    ),
  },
  {
    q: "My question is about buying insurance coverage. Can you help?",
    a: "Questions about purchasing coverage are usually best handled by a licensed insurance agent or broker.",
  },
  {
    q: "How much time do I have to sue my insurer?",
    a: (
      <>
        Deadlines depend on your state and the wording of your policy, and some are shorter than people expect. Don&rsquo;t
        wait &mdash; <Link href="/blog/my-insurer-did-not-pay-and-i-want-to-sue-them-how-much-time-do-i-have">read
        more</Link> or contact us as soon as you can.
      </>
    ),
  },
  {
    q: "I lost my insurance policy. What do I do?",
    a: (
      <>
        You&rsquo;re entitled to a copy of your policy. Start by requesting a certified copy from your insurer.{" "}
        <Link href="/blog/i-lost-my-insurance-policy-what-do-i-do">Here&rsquo;s how &rarr;</Link>
      </>
    ),
  },
  {
    q: "Does it cost anything to talk to you?",
    a: "No. The first conversation is free and there's no obligation. We'll help you understand where you stand and what kind of help you need.",
  },
];

export default function FaqPage() {
  return (
    <main>
      <PageHead
        current="FAQ"
        title="Questions, answered plainly."
        photo={{ src: "/images/kathleen-forest-path.jpg", alt: "Kathleen DeFever on a forest path", focus: "50% 40%" }}
        lede="Insurance is written in its own language. Here's what people ask us most — in ours."
      />
      <section className="content-sec with-aside">
        <div className="content-body">
          <div className="faq">
            {FAQS.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <div className="faq-a">{f.a}</div>
              </details>
            ))}
          </div>
          <div className="ctabox">
            <div>
              <h3>Didn&rsquo;t see your question?</h3>
              <p>Call 844-MIS-1415 (844-647-1415), or send us a note.</p>
            </div>
            <Link href="/contact" className="btn gold">
              Let&rsquo;s talk <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
        <SideCard links={HELP_LINKS} current="/faq" title="Getting help" />
      </section>
    </main>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import LineArt from "@/components/LineArt";
import { PRACTICE_AREAS } from "@/lib/practice";

export const metadata: Metadata = {
  title: "How We Help",
  description:
    "Homeowners, tenants and landlords, and fire loss claims: how MisInsured helps you understand your claim and get what you're owed.",
};

const STEPS = [
  {
    n: "01",
    title: "Tell us what happened",
    body: "A free, no-obligation conversation about your loss, your policy, and where the claim stands today.",
  },
  {
    n: "02",
    title: "We read the fine print",
    body: "We review your policy and the insurer's position to find what they missed, misread, or left out.",
  },
  {
    n: "03",
    title: "You get a clear plan",
    body: "Whether you need a public adjuster, an attorney, or both, you'll know your options and the next step.",
  },
];

export default function HowWeHelpPage() {
  return (
    <main>
      <PageHead
        eyebrow="How we help"
        title="We find what they overlook."
        lede="Expert guidance to help you understand your claim, know your options, and decide what to do next."
        photo={{ src: "/images/kathleen-meadow-plum.jpg", alt: "Kathleen DeFever standing in a meadow wearing fire boots", focus: "50% 60%" }}
      />

      <section className="sec">
        <div className="steps">
          {STEPS.map((s) => (
            <div className="step" key={s.n}>
              <span className="step-n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {PRACTICE_AREAS.map((a, i) => (
        <section key={a.id} id={a.id} className={`area sec${i % 2 === 0 ? " on-cream" : ""}`}>
          <div className="area-grid">
            <div className="area-photo">
              <Image
                src={a.photo.src}
                alt={a.photo.alt}
                fill
                sizes="(max-width: 900px) 100vw, 34vw"
                style={{ objectPosition: a.photo.focus ?? "50% 50%" }}
              />
            </div>
            <div className="area-head">
              <LineArt name={a.art} />
              <h2 className="display">{a.title}</h2>
              <p>{a.intro}</p>
            </div>
            <div className="area-list">
              <span className="eyebrow">What we handle</span>
              <ul className="dotlist">
                {a.issues.map((issue) => (
                  <li key={issue}>{issue}</li>
                ))}
              </ul>
              <Link href="/contact" className="textlink">
                Talk about your {a.title.toLowerCase()} claim <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
          <ol className="story" aria-label={`How a ${a.title.toLowerCase()} claim usually goes`}>
            {a.story.map((beat, n) => (
              <li key={beat.title} className={`story-beat${n === a.story.length - 1 ? " is-us" : ""}`}>
                <LineArt name={beat.art} />
                <span className="story-n">{String(n + 1).padStart(2, "0")}</span>
                <h3>{beat.title}</h3>
                <p>{beat.body}</p>
              </li>
            ))}
          </ol>
        </section>
      ))}

      <section className="content-sec">
        <div className="ctabox" style={{ marginTop: 0 }}>
          <div>
            <h3>Not sure which applies to you?</h3>
            <p>Most claims don&rsquo;t fit neatly in a box. Tell us what happened and we&rsquo;ll sort it out together.</p>
          </div>
          <Link href="/contact" className="btn gold">
            Let&rsquo;s talk <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </section>
    </main>
  );
}

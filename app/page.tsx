import Image from "next/image";
import Link from "next/link";
import PostCard from "@/components/PostCard";
import ChatWidget from "@/components/ChatWidget";
import HeroVideo from "@/components/HeroVideo";
import HeroMessage from "@/components/HeroMessage";
import PhotoHero from "@/components/PhotoHero";
import LineArt from "@/components/LineArt";
import { PRACTICE_AREAS } from "@/lib/practice";

const FEATURED_POSTS = [
  {
    slug: "even-beyonce-feels-your-insurance-woes",
    date: "April 1, 2024",
    title: "Even Beyonce Feels Your Insurance Woes",
  },
  {
    slug: "radio-appearance-insurance-companies-withhold-policies-for-california-homeowners-due-to-wildfire-risks",
    date: "September 2, 2022",
    title: "Radio Appearance on KCBS: Insurers Withhold Policies for CA Homeowners Due to Wildfire Risk",
  },
  {
    slug: "certified-in-colorado",
    date: "February 16, 2022",
    title: "Certified Public Insurance Adjuster in Colorado",
  },
  {
    slug: "fire-victims-hire-a-public-adjuster",
    date: "October 5, 2020",
    title: "NBC Bay Area News to Fire Victims: Hire a Public Adjuster",
  },
];

export default function Home() {
  return (
    <main>
      {/* ───────────── HERO ───────────── */}
      <PhotoHero
        labelledBy="hero-title"
        photo={{
          src: "/images/kathleen-forest.jpg",
          alt: "Kathleen DeFever standing in a sunlit forest wearing yellow-trimmed fire boots",
        }}
        aside={<HeroMessage />}
      >
        <h1 id="hero-title" className="hero-title">
          <span className="ht-light">Your Insurance Claim</span>
          <span className="ht-strong">Shouldn&rsquo;t Be</span>
          <span className="ht-strong">Another Disaster.</span>
        </h1>
        <span className="rule" aria-hidden="true" />
        <p className="kicker">
          We won&rsquo;t <b>miss</b> a thing.
        </p>
        <p className="hero-lede">
          Expert guidance to help you understand your claim, know your options, and decide what to do next.
        </p>
        <div className="hero-ctas">
          <Link href="/contact" className="btn gold">
            Let&rsquo;s talk <span aria-hidden="true">&rarr;</span>
          </Link>
          <Link href="#how-we-help" className="btn outline">
            See how we can help
          </Link>
        </div>
      </PhotoHero>

      {/* ───────────── HOW CAN WE HELP ───────────── */}
      <section className="help-strip" id="how-we-help" aria-labelledby="help-title">
        <div className="help-intro">
          <h2 id="help-title" className="help-title">
            <span className="hw-big">How</span>
            <span className="hw-small">can we help</span>
            <span className="hw-q" aria-hidden="true">
              ?
            </span>
          </h2>
          <span className="rule" aria-hidden="true" />
          <p className="help-sub">
            We find what they overlook.
            <br />
            You get what you <em>deserve</em>.
          </p>
          <Link href="/how-we-help" className="textlink">
            Our approach <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
        {PRACTICE_AREAS.map((a) => (
          <Link key={a.id} href={`/how-we-help#${a.id}`} className="help-card">
            <LineArt name={a.art} />
            <h3>{a.title}</h3>
            <p>{a.blurb}</p>
            <span className="textlink small">
              Learn more <span aria-hidden="true">&rarr;</span>
            </span>
          </Link>
        ))}
      </section>

      {/* ───────────── TESTIMONIAL BAR ───────────── */}
      <section className="proof-bar" aria-label="Client testimonial">
        <figure className="proof-quote">
          <span className="pq-mark" aria-hidden="true">
            &ldquo;
          </span>
          <blockquote>
            Kathleen is <b>smart</b>, tenacious, and truly cares.
            <br />
            She&rsquo;s the advocate you want in <em>your</em> corner.
          </blockquote>
          <span className="pq-mark close" aria-hidden="true">
            &rdquo;
          </span>
        </figure>
        <div className="proof-cta">
          <span className="eyebrow gold">Real people. Real results.</span>
          <Link href="/about" className="textlink light small">
            See client stories <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
        <div className="proof-mono" aria-hidden="true">
          <span>M</span>
        </div>
        <p className="proof-tag">
          <span>
            May have been
            <br />
            <b>Mis</b>insured.
            <br />
            Not anymore.
          </span>
        </p>
      </section>

      {/* ───────────── TWO LICENSES ───────────── */}
      <section className="split sec">
        <div className="split-photo">
          <Image
            src="/images/kathleen-boots.jpg"
            alt="Kathleen pulling on her yellow fire boots beside her car"
            fill
            sizes="(max-width: 900px) 100vw, 40vw"
          />
        </div>
        <div className="split-copy">
          <span className="eyebrow">Two hats. One advocate.</span>
          <h2 className="display">
            Insurance attorney <span className="plus">+</span> public adjuster.
          </h2>
          <p>
            Most people have to choose between a lawyer who litigates and an adjuster who documents the loss. Kathleen is
            one of the few professionals in the United States who has worked as both &mdash; so your claim is built right
            from day one, and fought for if it comes to that.
          </p>
          <div className="duo">
            <div>
              <h3>Public Adjuster</h3>
              <ul className="dotlist">
                <li>Analyzes and documents your damages</li>
                <li>Prepares claim forms and contents inventories</li>
                <li>Negotiates your settlement &mdash; works only for you</li>
              </ul>
              <Link href="/public-adjuster" className="textlink small">
                What a public adjuster does <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
            <div>
              <h3>Insurance Attorney</h3>
              <ul className="dotlist">
                <li>Trained in insurance law and litigation</li>
                <li>Handles bad-faith denials and disputes</li>
                <li>Covers any type of insurance, not just property</li>
              </ul>
              <Link href="/consumer-insurance-attorney" className="textlink small">
                When you need an attorney <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── MEET KATHLEEN ───────────── */}
      <section className="meet sec on-cream">
        <div className="meet-grid">
          <div className="meet-copy">
            <span className="eyebrow">Meet Kathleen</span>
            <h2 className="display">
              &ldquo;I read the fine print so you don&rsquo;t have to. I fight for what you&rsquo;re <em>owed</em>.&rdquo;
            </h2>
            <p>
              Kathleen M. DeFever has spent more than 15 years advising insurance consumers. She holds a Master of
              Insurance Law (LLM) from the University of Connecticut School of Law and is pursuing her insurance law
              doctorate at Ghent University.
            </p>
            <div className="stat-row">
              <div className="stat">
                <b>15+</b>
                <span>Years advising consumers</span>
              </div>
              <div className="stat">
                <b>2</b>
                <span>Licenses: attorney &amp; adjuster</span>
              </div>
              <div className="stat">
                <b>LLM</b>
                <span>Insurance law, UConn</span>
              </div>
            </div>
            <Link href="/about" className="btn outline">
              More about Kathleen <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
          <div className="meet-media">
            <div className="meet-portrait">
              <Image
                src="/images/kathleen-studio.jpg"
                alt="Portrait of Kathleen DeFever"
                fill
                sizes="(max-width: 900px) 80vw, 30vw"
              />
            </div>
            <div className="meet-video">
              <HeroVideo />
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── TALK IT THROUGH ───────────── */}
      <section className="chatsec sec">
        <div className="chat-head">
          <span className="eyebrow">Talk it through</span>
          <h2 className="display">Not sure where to start? Ask.</h2>
          <p>The same questions we&rsquo;d ask you on the phone &mdash; answer them here first.</p>
        </div>
        <ChatWidget />
      </section>

      {/* ───────────── PRESS ───────────── */}
      <section className="press">
        <div className="wrap">
          <span className="eyebrow">As seen &amp; heard on</span>
          <div className="outlets">
            <span>NBC Bay Area</span>
            <span>KCBS Radio</span>
            <span>KALW 97.1 SF</span>
            <span>AIDA Europe</span>
          </div>
        </div>
      </section>

      {/* ───────────── RESOURCES ───────────── */}
      <section className="sec">
        <div className="blog-top">
          <div>
            <span className="eyebrow">Resources</span>
            <h2 className="display">Latest from MisInsured</h2>
          </div>
          <Link href="/blog" className="textlink">
            Read the full blog <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
        <div className="blog-grid">
          {FEATURED_POSTS.map((p) => (
            <PostCard key={p.slug} href={`/blog/${p.slug}`} date={p.date} title={p.title} />
          ))}
        </div>
      </section>

      {/* ───────────── CLOSING CTA ───────────── */}
      <section className="closer">
        <Image src="/images/kathleen-meadow.jpg" alt="" fill sizes="100vw" className="closer-bg" />
        <div className="closer-in">
          <h2 className="display">
            They missed something.
            <br />
            <em>We won&rsquo;t.</em>
          </h2>
          <p>Tell us what happened. We&rsquo;ll help you understand where you stand &mdash; and what to do next.</p>
          <div className="hero-ctas">
            <Link href="/contact" className="btn gold">
              Let&rsquo;s talk <span aria-hidden="true">&rarr;</span>
            </Link>
            <a href="tel:+18446471415" className="btn outline light">
              (844) 647-1415
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

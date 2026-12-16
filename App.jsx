import { useState } from "react";
import "./styles.css";
import step1 from "./step-1.jpg";
import step2 from "./step-2.jpg";
import step3 from "./step-3.jpg";
import connectImg from "./connect.jpg";
import togetherImg from "./together.jpg";

const NAV = [
  { href: "#connect", label: "Call/Chat Now" },
  { href: "#connect", label: "In-Person Visit" },
  { href: "#pricing", label: "Pricing" },
  { href: "#safety", label: "Safety" },
  { href: "#faq", label: "FAQ" },
];

const WHY = [
  { t: "Quiet evenings", d: "When you want someone to ask how your day went." },
  { t: "Stress you can’t share", d: "Things that don’t fit at the office or at home." },
  { t: "A new city", d: "You have an address, but no one to call yet." },
  { t: "Parents living alone", d: "Regular conversation or a visit they look forward to." },
  { t: "Late nights", d: "When your thoughts won’t settle and you need to talk them out." },
];

const WAYS = [
  { t: "Private chat", tag: "Chat · per minute", d: "Type at your own pace. Billed per minute, and you can end it at any time." },
  { t: "Audio call", tag: "Audio call · per minute", d: "Talk it through on a private call. Your phone number is never shared." },
  { t: "Video call", tag: "Video call · your camera stays off", d: "See your companion’s face while you talk. Your own camera stays off." },
  { t: "In-person visit", tag: "In person · per hour", d: "Book a companion for a walk, a café visit or time with an older parent." },
];

const HOW = [
  { t: "Sign up", d: "Use your phone number and a one-time password." },
  { t: "Choose a companion", d: "By language, interests and how you want to talk." },
  { t: "Add to wallet", d: "Pay by UPI, card or net banking. Pay only for minutes used." },
  { t: "Talk and rate", d: "Start your session and rate it when it ends." },
];

const CHECKS = ["ID verification", "Background check", "Assessment", "Interview", "Boundaries training"];

const STATS = [
  { n: "Up to 15", d: "Lacking social connection is linked to a risk of early death similar to smoking up to 15 cigarettes a day.", s: "U.S. Surgeon General’s Advisory, 2023" },
  { n: "17–21%", d: "Of people aged 13 to 29 worldwide say they feel lonely.", s: "World Health Organization, 2025" },
  { n: "29% & 32%", d: "Poor social relationships were linked to higher risk of heart disease and stroke.", s: "Heart (BMJ), 2016" },
];


const FAQS = [
  { q: "Is XtraCompanion a dating app?", a: "No. Sessions are conversation and company only. Romantic behaviour leads to a ban." },
  { q: "Is this the same as therapy?", a: "No. Companions are trained listeners, not therapists. They do not diagnose, treat or give medical advice." },
  { q: "Will my companion see my phone number?", a: "No. Your number is never shared." },
  { q: "Where do you offer in-person visits?", a: "In-person visits are available in select cities. Chat and calls work from anywhere." },
  { q: "Is the first chat free?", a: "Yes. After that, sessions are charged at the companion’s listed rate." },
  { q: "How does payment work?", a: "Add money to your wallet by UPI, card or net banking. Chat and calls are billed per minute, and visits per hour." },
  { q: "Is my conversation private?", a: "Your phone number is never shared and companions see only your first name." },
  { q: "Can I end a session any time?", a: "Yes. You pay only for the time you use." },
];

function Logo({ onDark }) {
  return (
    <a className="logo" href="#top" style={onDark ? { color: "#fff" } : undefined}>
      <i>♥</i>XtraCompanion
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="banner">
        First chat free when you sign up today.<a href="#start">Register now</a>
      </div>
      <header>
        <div className="wrap bar">
          <Logo />
          <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>Menu</button>
          <nav id="nav" aria-label="Main" className={open ? "open" : ""}>
            <ul>
              {NAV.map((n) => (
                <li key={n.label}><a href={n.href} onClick={() => setOpen(false)}>{n.label}</a></li>
              ))}
              <li><a className="btn" href="#start" onClick={() => setOpen(false)}>Sign up</a></li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="txt">
          <h1>Someone to talk to, whenever you need it</h1>
          <p className="lead">Talk to a trained, verified listener by chat, call or video, or book an in-person visit. Private and non-clinical.</p>
          <a className="btn" href="#start">Start a conversation</a>
        </div>
        <div className="art" aria-hidden="true">
          <div className="bub b1">How was your day?</div>
          <div className="bub b2">I’m here to listen.</div>
          <div className="disc"><span className="heart">♥</span></div>
        </div>
      </div>
    </section>
  );
}

function Evening() {
  return (
    <section className="evening">
      <div className="wrap">
        <div>
          <h2>When evenings feel quiet, talk to someone who truly listens.</h2>
          <p>Get confidential emotional support from a trained companion who understands.</p>
          <a className="btn" href="#start">Start a conversation</a>
        </div>
        <div className="card"><p>XtraCompanion is non-clinical human support for everyday loneliness and stress. It is not therapy, emergency care or a dating service.</p></div>
      </div>
    </section>
  );
}

const IS = ["A place to be heard, about a hard day, a quiet weekend or a worry you haven’t said out loud.", "Companions you choose by language and interest.", "Trained listeners who keep clear boundaries."];
const ISNOT = ["Not therapy, and companions are not doctors, nurses or psychologists.", "Not medical advice, caregiving or crisis support.", "Not dating, and no romantic or physical services.", "If you need clinical care, companions will encourage you to reach a qualified professional."];

function WhatIs() {
  return (
    <section className="center">
      <div className="wrap">
        <h2>What XtraCompanion is, and what it is not</h2>
        <div className="isnot">
          <div className="card2 yes"><h3>What it is</h3><ul>{IS.map((t) => <li key={t}>{t}</li>)}</ul></div>
          <div className="card2 no"><h3>What it is not</h3><ul>{ISNOT.map((t) => <li key={t}>{t}</li>)}</ul></div>
        </div>
      </div>
    </section>
  );
}

const STEPS3 = [
  { img: step1, alt: "A young man smiling as he browses companions on his phone at home", t: "Find a companion who gets you", d: "Browse by language and interest." },
  { img: step2, alt: "A young man smiling and talking on a phone call on his sofa", t: "Say everything you’ve been holding in", d: "No judgement. Go at your pace." },
  { img: step3, alt: "A young man smiling and walking through a sunny park", t: "Feel lighter", d: "Come back whenever you need to." },
];

function Steps() {
  return (
    <section className="center">
      <div className="wrap">
        <h2>Most people feel lighter after one conversation</h2>
        <p className="sub">It’s as easy as 1, 2, 3.</p>
        <div className="steps3">
          {STEPS3.map((s, i) => (
            <div className="s3" key={s.t}>
              <img src={s.img} alt={s.alt} loading="lazy" />
              <span>{i + 1}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Why() {
  return (
    <section className="alt center">
      <div className="wrap">
        <h2>Who people come to us for</h2>
        <div className="grid">
          {WHY.map((w) => <div className="card2" key={w.t}><h3>{w.t}</h3><p>{w.d}</p></div>)}
        </div>
      </div>
    </section>
  );
}

function Connect() {
  return (
    <section id="connect">
      <div className="wrap">
        <div className="center">
          <h2>Four ways to connect</h2>
          <p className="sub">No pressure to do more than you’re ready for. Text, voice, video or in person.</p>
        </div>
        <div className="connect">
          <img src={connectImg} alt="A young man smiling during a video call with an older woman, with call controls on screen" loading="lazy" />
          <div className="ways">
            {WAYS.map((w) => (
              <div className="way" key={w.t}>
                <h3>{w.t}</h3>
                <p>{w.d}</p>
                <small>{w.tag}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function How() {
  return (
    <section className="alt center">
      <div className="wrap">
        <h2>How it works</h2>
        <ol className="how">
          {HOW.map((h) => <li key={h.t}><h3>{h.t}</h3><p>{h.d}</p></li>)}
        </ol>
      </div>
    </section>
  );
}

function Safety() {
  return (
    <section id="safety" className="center">
      <div className="wrap">
        <h2>How we keep you safe</h2>
        <p className="sub">Your phone number is never shared, and companions see only your first name.</p>
        <ul className="checks">{CHECKS.map((c) => <li key={c}>{c}</li>)}</ul>
      </div>
    </section>
  );
}

const PRICES = [
  { t: "Private chat", p: "₹__ / min", d: "Pay only for the minutes you use." },
  { t: "Audio call", p: "₹__ / min", d: "A private call. Your number stays hidden." },
  { t: "Video call", p: "₹__ / min", d: "Your own camera stays off." },
  { t: "In-person visit", p: "₹__ / hour", d: "Counted from the moment your companion meets you." },
];

function Cost() {
  return (
    <section id="pricing" className="center">
      <div className="wrap">
        <h2>What it costs</h2>
        <p className="sub">Chat and calls are billed per minute. Visits are billed per hour. Your first chat is free. Replace the ₹__ with your real rates.</p>
        <div className="grid">
          {PRICES.map((x) => (
            <div className="card2 price" key={x.t}>
              <h3>{x.t}</h3>
              <b>{x.p}</b>
              <p>{x.d}</p>
            </div>
          ))}
        </div>
        <p style={{ marginTop: "1.8rem" }}><a className="btn out" href="#">See full pricing</a></p>
      </div>
    </section>
  );
}

const STORIES = [
  { q: "Add a short quote from a real client, with their permission.", n: "Client name, age", c: "City", r: "Add the result in their own words" },
  { q: "Add a short quote from a real client, with their permission.", n: "Client name, age", c: "City", r: "Add the result in their own words" },
  { q: "Add a short quote from a real client, with their permission.", n: "Client name, age", c: "City", r: "Add the result in their own words" },
];

function Stories() {
  return (
    <section id="stories" className="center">
      <div className="wrap">
        <h2>Real people, real results</h2>
        <p className="sub">Stories from people who talked to a companion. Use only real stories that clients have agreed to share.</p>
        <div className="grid">
          {STORIES.map((s, i) => (
            <figure className="card2 quote" key={i}>
              <div className="ph">Photo or video</div>
              <blockquote>“{s.q}”</blockquote>
              <figcaption><b>{s.n}</b><small>{s.c}</small></figcaption>
              <em>{s.r}</em>
            </figure>
          ))}
        </div>
        <p style={{ marginTop: "1.8rem" }}><a className="btn out" href="#">Watch all stories</a></p>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="stats center">
      <div className="wrap">
        <h2>The loneliness epidemic</h2>
        <p className="sub" style={{ color: "#c5cdf0" }}>What research says about loneliness and health.</p>
        <div className="grid">
          {STATS.map((s) => (
            <div className="stat" key={s.n}><b>{s.n}</b><p>{s.d}</p><small>Source: {s.s}</small></div>
          ))}
        </div>
      </div>
    </section>
  );
}

const ARTICLES = Array.from({ length: 6 }, (_, i) => ({ outlet: "Publication name", date: "Month DD, YYYY", title: "Add your article headline here (" + (i + 1) + ")", url: "#" }));
const PODCASTS = Array.from({ length: 3 }, (_, i) => ({ outlet: "Podcast name", date: "Month DD, YYYY", title: "Add your podcast episode title here (" + (i + 1) + ")", url: "#" }));

function Media() {
  const [tab, setTab] = useState("articles");
  const items = tab === "articles" ? ARTICLES : PODCASTS;
  return (
    <section id="media" className="alt center">
      <div className="wrap">
        <h2>Media &amp; Publications</h2>
        <p className="sub">In the news. Replace these placeholders with your real coverage, or remove this section until you have some.</p>
        <div className="tabs" role="tablist">
          <button role="tab" aria-selected={tab === "articles"} className={tab === "articles" ? "on" : ""} onClick={() => setTab("articles")}>Articles &amp; News</button>
          <button role="tab" aria-selected={tab === "podcasts"} className={tab === "podcasts" ? "on" : ""} onClick={() => setTab("podcasts")}>Podcasts</button>
        </div>
        <div className="grid news">
          {items.map((a) => (
            <a className="card2 news-card" href={a.url} key={a.title}>
              <div className="ph">Image</div>
              <small>{a.date} · {a.outlet}</small>
              <h3>{a.title}</h3>
              <span>Read on {a.outlet}</span>
            </a>
          ))}
        </div>
        <p style={{ marginTop: "1.8rem" }}><a className="btn out" href="#">Read all press coverage</a></p>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="center">
      <div className="wrap">
        <h2>Frequently asked questions</h2>
        <div className="faq">
          {FAQS.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
        </div>
      </div>
    </section>
  );
}

const SUPPORT = [
  { t: "Stress you can’t share", d: "Work or relationship worries, in a judgement-free space." },
  { t: "Can’t be with your parents?", d: "Book an in-person companion for walks, chess, reading or simply time together." },
  { t: "Good news, no one to tell?", d: "Share it with someone who’s glad to hear it." },
  { t: "Heartbreak or loneliness", d: "Chat with a real human who listens with care." },
];

function Cta() {
  return (
    <section id="start" className="together">
      <div className="wrap">
        <img src={togetherImg} alt="Two XtraCompanion team members smiling, with the words Real Conversations, Real Humans and Real Warmth" loading="lazy" />
        <div>
          <h2>You don’t have to face it alone.</h2>
          <p className="lead">Stressed, lonely, celebrating, or just need someone to listen. We’re here for you.</p>
          <ul className="support">
            {SUPPORT.map((s) => (
              <li key={s.t}><b>{s.t}</b><span>{s.d}</span></li>
            ))}
          </ul>
          <ul className="perks">
            <li>Your first session is on us</li>
            <li>Sign up in 30 seconds with a mobile OTP</li>
            <li>No credit card required</li>
          </ul>
          <a className="btn" href="#">Register now</a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="about">
      <div className="wrap">
        <div className="foot">
          <Logo onDark />
          <ul>
            {[["Home", "#top"], ["Ways to connect", "#connect"], ["Pricing", "#pricing"], ["FAQ", "#faq"]].map(([l, h]) => <li key={l}><a href={h}>{l}</a></li>)}
          </ul>
        </div>
        <p>XtraCompanion is not a crisis service. If you are in danger, call <a href="tel:112">112</a>, India’s emergency number.</p>
        <p>© XtraCompanion</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero /><Evening /><WhatIs /><Steps /><Why /><Connect /><How /><Safety /><Cost /><Stories /><Stats /><Media /><Faq /><Cta />
      </main>
      <Footer />
    </>
  );
}

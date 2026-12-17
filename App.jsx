import { useState, useEffect, useRef } from "react";
import "./styles.css";
import step1 from "./step-1.jpg";
import step2 from "./step-2.jpg";
import step3 from "./step-3.jpg";
import connectImg from "./connect.jpg";
import togetherImg from "./together.jpg";

const NAV = [
  { href: "#/companions/online", label: "Chat & Call" },
  { href: "#/companions/visit", label: "In-Person Visit" },
  { href: "#/pricing", label: "Pricing" },
  { href: "#/stories", label: "Stories" },
  { href: "#/support", label: "Support" },
];

const WHY = [
  { t: "Quiet evenings", d: "When you want someone to ask how your day went." },
  { t: "Stress you can’t share", d: "Things that don’t fit at the office or at home." },
  { t: "A new city", d: "You have an address, but no one to call yet." },
  { t: "Parents living alone", d: "Regular conversation or a visit they look forward to." },
  { t: "Late nights", d: "When your thoughts won’t settle and you need to talk them out." },
];

const WAYS = [
  { t: "Private chat", tag: "Chat · ₹499 per session", href: "#/book?mode=chat", d: "Type at your own pace. You can end it at any time." },
  { t: "Audio call", tag: "Audio call · ₹799 per session", href: "#/book?mode=audio", d: "Talk it through on a private call. Your phone number is never shared." },
  { t: "Video call", tag: "Video call · ₹999 per session", href: "#/book?mode=video", d: "See your companion’s face while you talk. Your own camera stays off." },
  { t: "In-person visit", tag: "In person · packages from ₹499", href: "#/book?mode=visit", d: "Book a companion for a walk, a café visit or time with an older parent." },
];

const HOW = [
  { t: "Sign up", d: "Use your phone number and a one-time password." },
  { t: "Choose a companion", d: "By language, interests and how you want to talk." },
  { t: "Book a session", d: "Choose chat, call, video or an in-person package." },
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
  { q: "Where do you offer in-person visits?", a: "In-person visits are available in Delhi and Noida, at public places only. Chat and calls work from anywhere." },
  { q: "Is the first chat free?", a: "Yes. After that, each session is priced as shown on the Pricing page." },
  { q: "How does payment work?", a: "Prices are on the Pricing page. Payment details are shared when your booking is confirmed." },
  { q: "Is my conversation private?", a: "Your phone number is never shared and companions see only your first name." },
  { q: "Can I end a session any time?", a: "Yes. You can end a chat or call at any time." },
];

function Logo({ onDark }) {
  return (
    <a className="logo" href="#/" style={onDark ? { color: "#fff" } : undefined}>
      <i>♥</i>XtraCompanion
    </a>
  );
}

function Header({ user }) {
  const [open, setOpen] = useState(false);
  const here = typeof window !== "undefined" ? window.location.hash : "";
  return (
    <>
      <div className="banner">
        First chat free when you sign up today.<a href="#/signup">Register now</a>
      </div>
      <header>
        <div className="wrap bar">
          <Logo />
          <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>Menu</button>
          <nav id="nav" aria-label="Main" className={open ? "open" : ""}>
            <ul>
              {NAV.map((n) => (
                <li key={n.label}><a href={n.href} aria-current={here === n.href ? "page" : undefined} onClick={() => setOpen(false)}>{n.label}</a></li>
              ))}
              {WA && <li><a className="btn wa" href={"https://wa.me/" + WA} target="_blank" rel="noreferrer">WhatsApp</a></li>}
              <li><button className="btn glow" onClick={() => { setOpen(false); openBooking(); }}>Book now</button></li>
              <li>{user ? <a className="btn out" href="#/account" onClick={() => setOpen(false)}>My account</a> : <a className="btn out" href="#/signup" onClick={() => setOpen(false)}>Sign up</a>}</li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}

function Typed({ words }) {
  const still = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    if (still) return;
    const w = words[i];
    let t;
    if (!del && n < w.length) t = setTimeout(() => setN(n + 1), 110);
    else if (!del) t = setTimeout(() => setDel(true), 1500);
    else if (n > 0) t = setTimeout(() => setN(n - 1), 55);
    else { setDel(false); setI((i + 1) % words.length); }
    return () => clearTimeout(t);
  }, [n, del, i]);
  if (still) return <span className="typed">{words[0]}</span>;
  return <span className="typed">{words[i].slice(0, n)}<i className="caret" aria-hidden="true" /></span>;
}

function Hero() {
  const feats = [["🎧", "Trained listeners"], ["🔒", "Private by design"], ["🤝", "Real people"], ["📍", "Public places only"]];
  return (
    <section className="hero dark" id="top">
      <div className="wrap herogrid">
        <div className="herotxt">
          <span className="pill">✦ Real humans. Real conversations.</span>
          <h1 aria-label="Talk to a companion">
            <span className="h1s">Talk to a</span>
            <span className="h1b" aria-hidden="true"><Typed words={["COMPANION", "LISTENER", "FRIEND"]} /></span>
            <span className="h1t">FOR THE DAYS YOU NEED SOMEONE</span>
          </h1>
          <ul className="feats">
            {feats.map(([i, t]) => <li key={t}><span>{i}</span>{t}</li>)}
          </ul>
          <p className="scriptline">Talk it out, feel lighter ♥</p>
          <div className="herobtns">
            <button className="btn glow" onClick={openBooking}>Book now →</button>
            <a className="btn out" href="#/companions/online">Start a conversation</a>
            {WA && <a className="btn wa" href={"https://wa.me/" + WA} target="_blank" rel="noreferrer">Chat on WhatsApp</a>}
          </div>
          <p className="hnote">Not therapy and not an emergency service.</p>
        </div>
        <div className="herocard">
          <img src={step1} alt="A young man smiling as he chats with a companion on his phone" />
          <p className="hscript">Real conversations, real warmth ♥</p>
          <div className="hbot">
            <div className="hchip"><b>XtraCompanion</b><small>Good talks, one tap away</small></div>
            <div className="hchip pink">NOW IN DELHI &amp; NOIDA</div>
          </div>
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
          <div className="herobtns"><a className="btn" href="#/companions/online">Start a conversation</a><button className="btn out" onClick={openBooking}>Book now</button></div>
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
              <a className="way" href={w.href} key={w.t}>
                <h3>{w.t}</h3>
                <p>{w.d}</p>
                <small>{w.tag}</small>
              </a>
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
  { t: "Private chat", p: "₹499", d: "Per session. A private text chat with your companion.", mode: "chat" },
  { t: "Audio call", p: "₹799", d: "Per session. A private call. Your number stays hidden.", mode: "audio" },
  { t: "Video call", p: "₹999", d: "Per session. Your own camera stays off.", mode: "video" },
  { t: "In-person visit", p: "₹1,999", d: "Per visit, at a public place. Or choose a package from 1 to 10 hours.", mode: "visit" },
];

function Cost() {
  return (
    <section id="pricing" className="center">
      <div className="wrap">
        <h2>What it costs</h2>
        <p className="sub">Prices are per session. In-person visits are booked as packages at public places. Your first chat is free.</p>
        <div className="grid">
          {PRICES.map((x) => (
            <div className="card2 price" key={x.t}>
              <h3>{x.t}</h3>
              <b>{x.p}</b>
              <p>{x.d}</p>
              {x.mode === "visit" ? <button className="btn out" onClick={openBooking}>Book a package</button> : <a className="btn out" href={"#/book?mode=" + x.mode}>Book</a>}
            </div>
          ))}
        </div>
        <p style={{ marginTop: "1.8rem" }}><a className="btn out" href="#/pricing">See full pricing</a></p>
      </div>
    </section>
  );
}

const STORIES = [
  { q: "Add a short quote from a real client, with their permission.", n: "Client name, age", c: "City", r: "Add the result in their own words" },
  { q: "Add a short quote from a real client, with their permission.", n: "Client name, age", c: "City", r: "Add the result in their own words" },
  { q: "Add a short quote from a real client, with their permission.", n: "Client name, age", c: "City", r: "Add the result in their own words" },
];

function Stories({ full }) {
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
        {!full && <p style={{ marginTop: "1.8rem" }}><a className="btn out" href="#/stories">Watch all stories</a></p>}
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

function Media({ full }) {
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
        {!full && <p style={{ marginTop: "1.8rem" }}><a className="btn out" href="#/media">Read all press coverage</a></p>}
      </div>
    </section>
  );
}

function Faq({ full }) {
  return (
    <section id="faq" className="center">
      <div className="wrap">
        <h2>Frequently asked questions</h2>
        <div className="faq">
          {FAQS.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
        </div>
        {!full && <p style={{ marginTop: "1.8rem" }}><a className="btn out" href="#/support">More help</a></p>}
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
          <a className="btn" href="#/signup">Register now</a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <>
      <section className="band">
        <div className="wrap bandgrid">
          <div className="bandcard"><span className="bi">🎁</span><div><b>First chat free</b><small>Sign up today and talk to a companion on us.</small></div></div>
          <div className="bandmid">
            <button className="btn big" onClick={openBooking}>Book now →</button>
            <p>{WA ? <><a href={"https://wa.me/" + WA} target="_blank" rel="noreferrer">WhatsApp</a> · </> : null}<a href="#/support">Support</a> · <a href="#/signup">Sign up</a></p>
          </div>
          <div className="bandcard two">
            <div><b>Delhi and Noida</b><small>Public places only</small></div>
            <div><b>Strictly platonic</b><small>No dating or escort services</small></div>
          </div>
        </div>
      </section>
      <footer id="about">
        <div className="wrap">
          <div className="fgrid">
            <div className="fbrand">
              <Logo onDark />
              <p className="ftag">REAL HUMANS · REAL CONVERSATIONS · REAL WARMTH</p>
              <p>XtraCompanion lets you chat, call, video call or meet a trained listener at a public place in Delhi and Noida. It is not therapy and not a dating service.</p>
              <span className="fbadge">Strictly platonic · Public places only</span>
            </div>
            <div>
              <h4>Explore</h4>
              <ul>
                <li><button className="flink" onClick={openBooking}>Our 6 packages</button></li>
                <li><a href="#/companions/online">Chat &amp; Call</a></li>
                <li><a href="#/companions/visit">In-person visit</a></li>
                <li><a href="#/pricing">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4>Trust &amp; help</h4>
              <ul>
                <li><a href="#/safety">Safety &amp; boundaries</a></li>
                <li><a href="#/stories">Stories</a></li>
                <li><a href="#/media">Media</a></li>
                <li><a href="#/support">Support</a></li>
                <li><a href="#/signup">Sign up</a></li>
              </ul>
            </div>
            <div className="fright">
              <p className="script">Talk it out, feel lighter ♥</p>
              <small>Same city · New conversations</small>
              <div><button className="btn" onClick={openBooking}>Book now</button></div>
            </div>
          </div>
          <p className="code"><b>Platonic code:</b> XtraCompanion offers strictly platonic social companionship in public places. We do not provide dating, escort or sexual services. Romantic or inappropriate behaviour leads to removal.</p>
          <div className="fbottom"><span>© 2026 XtraCompanion. All rights reserved.</span><span><a href="#/safety">Safety</a> · <a href="#/support">Support</a></span></div>
          <p className="sos">XtraCompanion is not a crisis service. If you are in danger, call <a href="tel:112">112</a>, India’s emergency number.</p>
        </div>
      </footer>
    </>
  );
}


/* ---------- Settings you can edit ---------- */
const WA = ""; // your WhatsApp number with country code, digits only, e.g. "919876543210"
const DEMO = true; // shows "sample" notes. Set to false when real data is in.
const PREVIEW = false;
const CITIES = ["Delhi", "Noida"];
const LANGS = ["Hindi", "English", "Bengali", "Tamil"];
const INTERESTS = ["Music", "Books", "Walks", "Cooking", "Cricket", "Travel"];
const MODES = { chat: "Private chat", audio: "Audio call", video: "Video call", visit: "In-person visit" };
const COMPANIONS = [
  { id: "1", name: "Aarav", langs: ["Hindi", "English"], interests: ["Music", "Cricket"], modes: ["chat", "audio", "video"], city: "" },
  { id: "2", name: "Meera", langs: ["Hindi", "English"], interests: ["Books", "Walks"], modes: ["chat", "audio", "visit"], city: "Delhi" },
  { id: "3", name: "Kabir", langs: ["Hindi"], interests: ["Cricket", "Travel"], modes: ["chat", "audio"], city: "" },
  { id: "4", name: "Ananya", langs: ["English", "Bengali"], interests: ["Cooking", "Books"], modes: ["chat", "video", "visit"], city: "Noida" },
  { id: "5", name: "Rohan", langs: ["Hindi", "English"], interests: ["Walks", "Music"], modes: ["audio", "video", "visit"], city: "Delhi" },
  { id: "6", name: "Divya", langs: ["Tamil", "English"], interests: ["Cooking", "Travel"], modes: ["chat", "audio", "visit"], city: "Noida" },
];

function nav(h) {
  if (PREVIEW) window.dispatchEvent(new CustomEvent("go", { detail: h }));
  else window.location.hash = h;
}

function useRoute() {
  const [h, setH] = useState(() => (PREVIEW ? "#/" : window.location.hash || "#/"));
  useEffect(() => {
    let cur = PREVIEW ? "#/" : window.location.hash || "#/";
    const stack = [];
    const go = (x, push) => { if (push) stack.push(cur); cur = x; setH(x); window.scrollTo(0, 0); };
    const onHash = () => go(window.location.hash || "#/", false);
    const onGo = (e) => go(e.detail, true);
    const onBack = () => go(stack.pop() || "#/", false);
    const onClick = (e) => {
      if (!PREVIEW || !e.target.closest) return;
      const a = e.target.closest('a[href^="#/"]');
      if (a) { e.preventDefault(); go(a.getAttribute("href"), true); }
    };
    window.addEventListener("hashchange", onHash);
    window.addEventListener("go", onGo);
    window.addEventListener("goback", onBack);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("go", onGo);
      window.removeEventListener("goback", onBack);
      document.removeEventListener("click", onClick);
    };
  }, []);
  const [path, qs = ""] = h.replace(/^#/, "").split("?");
  return { seg: path.split("/").filter(Boolean), params: new URLSearchParams(qs), qs };
}

function goBack() {
  if (PREVIEW) window.dispatchEvent(new Event("goback"));
  else if (window.history.length > 1) window.history.back();
  else window.location.hash = "#/";
}

function PageHead({ title, sub }) {
  return (
    <section className="pagehead">
      <div className="wrap">
        <div className="crumbs"><button className="back" onClick={goBack}>← Back</button><a href="#/">Home</a></div>
        <h1>{title}</h1>
        {sub && <p className="sub" style={{ marginLeft: 0 }}>{sub}</p>}
      </div>
    </section>
  );
}

function CompanionCard({ c }) {
  const online = c.modes.filter((m) => m !== "visit");
  const visit = c.modes.includes("visit");
  return (
    <article className="card2 comp">
      <div className="ctop">
        <span className="av2">{c.name[0]}</span>
        <div><h3>{c.name}</h3><small>{c.langs.join(" · ")}</small></div>
      </div>
      {DEMO && <span className="badge">Sample profile</span>}
      <p>Likes: {c.interests.join(", ")}</p>
      <div className="chips">
        {c.modes.map((m) => <span key={m}>{MODES[m]}</span>)}
        {visit && <span>{c.city}</span>}
      </div>
      <div className="acts">
        {online.length > 0 && <a className="btn" href={"#/book?mode=" + online[0] + "&c=" + c.id}>Talk now</a>}
        {visit && <button className="btn out" onClick={openBooking}>Book a visit</button>}
      </div>
    </article>
  );
}

function Companions({ mode }) {
  const [lang, setLang] = useState("");
  const [interest, setInterest] = useState("");
  const [city, setCity] = useState("");
  const [q, setQ] = useState("");
  const list = COMPANIONS.filter((c) =>
    (mode === "visit" ? c.modes.includes("visit") : mode === "online" ? c.modes.some((m) => m !== "visit") : true) &&
    (!lang || c.langs.includes(lang)) && (!interest || c.interests.includes(interest)) &&
    (!city || c.city === city) && (!q || c.name.toLowerCase().includes(q.toLowerCase()))
  );
  const tabs = [["all", "All", "#/companions"], ["online", "Chat & Call", "#/companions/online"], ["visit", "In-Person", "#/companions/visit"]];
  return (
    <>
      <PageHead title="Find your companion" sub="Choose by language and interest, then chat, call or book a visit." />
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="tabs">{tabs.map(([k, l, h]) => <a key={k} href={h} className={"tabbtn" + (mode === k ? " on" : "")}>{l}</a>)}</div>
          <div className="filters">
            <input placeholder="Search by name" aria-label="Search by name" value={q} onChange={(e) => setQ(e.target.value)} />
            <select aria-label="Language" value={lang} onChange={(e) => setLang(e.target.value)}><option value="">Any language</option>{LANGS.map((l) => <option key={l}>{l}</option>)}</select>
            <select aria-label="Interest" value={interest} onChange={(e) => setInterest(e.target.value)}><option value="">Any interest</option>{INTERESTS.map((l) => <option key={l}>{l}</option>)}</select>
            <select aria-label="City" value={city} onChange={(e) => setCity(e.target.value)}><option value="">Any city</option>{CITIES.map((l) => <option key={l}>{l}</option>)}</select>
          </div>
          {list.length === 0 ? (
            <div className="card2 empty"><h3>No companions match</h3><p>Try removing a filter.</p><button className="btn out" onClick={() => { setLang(""); setInterest(""); setCity(""); setQ(""); }}>Clear filters</button></div>
          ) : (
            <div className="grid comps">{list.map((c) => <CompanionCard key={c.id} c={c} />)}</div>
          )}
        </div>
      </section>
    </>
  );
}

function Book({ params }) {
  const today = new Date().toISOString().split("T")[0];
  const [f, setF] = useState({ mode: params.get("mode") || "chat", c: params.get("c") || "", city: "", date: "", time: "", mins: "30", name: "", phone: "", note: "" });
  const [err, setErr] = useState("");
  const [done, setDone] = useState(null);
  const key = params.toString();
  useEffect(() => { setF((p) => ({ ...p, mode: params.get("mode") || p.mode, c: params.get("c") || p.c })); }, [key]);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const options = COMPANIONS.filter((c) => c.modes.includes(f.mode));
  const submit = (e) => {
    e.preventDefault();
    if (!f.name.trim()) return setErr("Please enter your name.");
    if (!/^[6-9]\d{9}$/.test(f.phone)) return setErr("Enter a valid 10-digit mobile number.");
    if (f.mode === "visit" && !f.city) return setErr("Please choose a city for the visit.");
    if (!f.date || f.date < today) return setErr("Please choose today or a later date.");
    if (!f.time) return setErr("Please choose a time.");
    setErr("");
    const comp = COMPANIONS.find((c) => c.id === f.c);
    const msg = ["XtraCompanion booking request", "Name: " + f.name.trim(), "Phone: " + f.phone, "Type: " + MODES[f.mode], "Companion: " + (comp ? comp.name : "Any available"), f.mode === "visit" ? "City: " + f.city : null, "Date: " + f.date + " at " + f.time, "Length: " + f.mins + " minutes", f.note.trim() ? "Note: " + f.note.trim() : null].filter(Boolean).join("\n");
    if (WA) window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(msg), "_blank");
    setDone(msg);
  };
  useEffect(() => { if (params.get("mode") === "visit") openBooking(); }, [key]);
  if (f.mode === "visit") {
    return (
      <>
        <PageHead title="Book an in-person visit" sub="Visits are booked as packages at public places in Delhi and Noida." />
        <section style={{ paddingTop: 0 }}><div className="wrap narrow">
          <div className="card2 form">
            <button className="btn" onClick={openBooking}>Choose a package</button>
            <button className="btn out" onClick={() => setF({ ...f, mode: "chat" })}>Book a chat or call instead</button>
          </div>
        </div></section>
      </>
    );
  }
  if (done) {
    return (
      <>
        <PageHead title="Request ready" sub={WA ? "We opened WhatsApp with your request. Press send there to confirm." : "Your request is ready. Booking by message is not connected yet."} />
        <section style={{ paddingTop: 0 }}><div className="wrap narrow">
          <pre className="card2 summary">{done}</pre>
          <div className="acts"><a className="btn" href="#/">Back to home</a><button className="btn out" onClick={() => setDone(null)}>Make another request</button></div>
        </div></section>
      </>
    );
  }
  return (
    <>
      <PageHead title="Book a session" sub="Tell us when and how you want to talk." />
      <section style={{ paddingTop: 0 }}><div className="wrap narrow">
        <form className="card2 form" onSubmit={submit} noValidate>
          <div className="field"><label htmlFor="mode">How do you want to talk?</label>
            <select id="mode" value={f.mode} onChange={set("mode")}>{Object.entries(MODES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
          <div className="field"><label htmlFor="comp">Companion</label>
            <select id="comp" value={f.c} onChange={set("c")}><option value="">Any available</option>{options.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
          {f.mode === "visit" && <div className="field"><label htmlFor="city">City</label>
            <select id="city" value={f.city} onChange={set("city")}><option value="">Choose a city</option>{CITIES.map((c) => <option key={c}>{c}</option>)}</select></div>}
          <div className="row">
            <div className="field"><label htmlFor="date">Date</label><input id="date" type="date" min={today} value={f.date} onChange={set("date")} /></div>
            <div className="field"><label htmlFor="time">Time</label><input id="time" type="time" value={f.time} onChange={set("time")} /></div>
          </div>
          <div className="field"><label htmlFor="mins">Length</label>
            <select id="mins" value={f.mins} onChange={set("mins")}>{["30", "60", "90", "120"].map((m) => <option key={m} value={m}>{m} minutes</option>)}</select></div>
          <div className="row">
            <div className="field"><label htmlFor="name">Your name</label><input id="name" autoComplete="name" value={f.name} onChange={set("name")} /></div>
            <div className="field"><label htmlFor="phone">Mobile number</label><input id="phone" inputMode="numeric" maxLength={10} autoComplete="tel" value={f.phone} onChange={set("phone")} /></div>
          </div>
          <div className="field"><label htmlFor="note">Anything we should know? (optional)</label><textarea id="note" rows={3} value={f.note} onChange={set("note")} /></div>
          {err && <p className="alert" role="alert">{err}</p>}
          <button className="btn" type="submit">{WA ? "Send request on WhatsApp" : "Create request"}</button>
          {DEMO && !WA && <p className="hint">Demo: requests are not sent anywhere yet. Add your WhatsApp number in App.jsx (WA) to receive them.</p>}
        </form>
      </div></section>
    </>
  );
}

function PricingPage() {
  return (
    <>
      <PageHead title="Pricing" sub="Chat and calls are priced per session. In-person visits are booked as packages. Your first chat is free." />
      <section style={{ paddingTop: 0 }}><div className="wrap narrow">
        <div className="card2 ptable">
          {PRICES.map((x) => (
            <div className="prow" key={x.t}>
              <div><h3>{x.t}</h3><small>{x.d}</small></div>
              <b>{x.p}</b>
              {x.mode === "visit" ? <button className="btn out" onClick={openBooking}>Book a package</button> : <a className="btn out" href={"#/book?mode=" + x.mode}>Book</a>}
            </div>
          ))}
        </div>
        <div className="acts"><a className="btn" href="#/signup">Sign up, first chat free</a><a className="btn out" href="#/companions">Browse companions</a></div>
      </div></section>
    </>
  );
}

function Signup({ setUser }) {
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [err, setErr] = useState("");
  const send = (e) => {
    e.preventDefault();
    if (!/^[6-9]\d{9}$/.test(phone)) return setErr("Enter a valid 10-digit mobile number.");
    setErr(""); setStep(2);
  };
  const verify = (e) => {
    e.preventDefault();
    if (!/^\d{4,6}$/.test(otp)) return setErr("Enter the 4 to 6 digit code.");
    setUser({ phone }); nav("#/companions/online");
  };
  return (
    <>
      <PageHead title="Sign up or log in" sub="Use your mobile number. Your first chat is free." />
      <section style={{ paddingTop: 0 }}><div className="wrap narrow">
        {step === 1 ? (
          <form className="card2 form" onSubmit={send} noValidate>
            <div className="field"><label htmlFor="p">Mobile number</label><input id="p" inputMode="numeric" maxLength={10} autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} /></div>
            {err && <p className="alert" role="alert">{err}</p>}
            <button className="btn" type="submit">Send code</button>
          </form>
        ) : (
          <form className="card2 form" onSubmit={verify} noValidate>
            <p>We sent a code to {phone}.</p>
            <div className="field"><label htmlFor="o">Enter code</label><input id="o" inputMode="numeric" maxLength={6} value={otp} onChange={(e) => setOtp(e.target.value)} /></div>
            {err && <p className="alert" role="alert">{err}</p>}
            <button className="btn" type="submit">Verify and continue</button>
            <button type="button" className="btn out" onClick={() => { setStep(1); setOtp(""); setErr(""); }}>Change number</button>
          </form>
        )}
        {DEMO && <p className="hint">Demo: no SMS is sent yet. Enter any 4-digit code to continue.</p>}
      </div></section>
    </>
  );
}

function Account({ user, setUser }) {
  return (
    <>
      <PageHead title="My account" />
      <section style={{ paddingTop: 0 }}><div className="wrap narrow">
        {user ? (
          <div className="card2 form">
            <p>Signed in as +91 {user.phone.slice(0, 2)}******{user.phone.slice(-2)}</p>
            <div className="acts"><a className="btn" href="#/companions/online">Find a companion</a><button className="btn out" onClick={() => { setUser(null); nav("#/"); }}>Log out</button></div>
          </div>
        ) : (
          <div className="card2 form"><p>You are not signed in.</p><a className="btn" href="#/signup">Sign up or log in</a></div>
        )}
      </div></section>
    </>
  );
}

function SupportPage() {
  return (
    <>
      <PageHead title="Support" sub="Answers to common questions." />
      <Faq full />
      <section className="alt center"><div className="wrap">
        <h2>Still need help?</h2>
        <p className="sub">If you are in danger, call 112 now. XtraCompanion is not a crisis service.</p>
        <p style={{ marginTop: "1.5rem" }}>
          {WA ? <a className="btn" href={"https://wa.me/" + WA} target="_blank" rel="noreferrer">Message us on WhatsApp</a> : <a className="btn" href="#/book?mode=chat">Book a chat</a>}
        </p>
      </div></section>
    </>
  );
}

function Home() {
  return (<><Hero /><Evening /><WhatIs /><Steps /><Why /><Connect /><How /><Safety /><Cost /><Stories /><Stats /><Media /><Faq /><Cta /></>);
}


function openBooking() { window.dispatchEvent(new Event("openbook")); }

const PACKAGES = [
  { id: "coffee", name: "Coffee Meet", price: 499, hours: "1 hour" },
  { id: "movie", name: "Movie Outing", price: 1099, hours: "3-4 hours" },
  { id: "shop", name: "Shopping Partner", price: 1199, hours: "3 hours" },
  { id: "event", name: "Event Companion", price: 1599, hours: "4 hours" },
  { id: "half", name: "Half Day", price: 2199, hours: "6 hours" },
  { id: "full", name: "Full Day", price: 3299, hours: "10 hours" },
];
const VENUES = {
  Delhi: ["Connaught Place (CP)", "Khan Market", "Select Citywalk, Saket", "DLF Promenade, Vasant Kunj", "Hauz Khas Village", "Lodhi Garden", "India Gate Lawns"],
  Noida: ["DLF Mall of India", "Sector 18 Market", "The Great India Place", "Okhla Bird Sanctuary"],
};
const rupee = (n) => "₹" + n.toLocaleString("en-IN");

function BookingModal({ onClose }) {
  const today = new Date().toISOString().split("T")[0];
  const [step, setStep] = useState(1);
  const [city, setCity] = useState("Delhi");
  const [pkg, setPkg] = useState("coffee");
  const [venue, setVenue] = useState("");
  const [f, setF] = useState({ name: "", phone: "", date: "", time: "", note: "", agree: false });
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");
  useEffect(() => {
    const k = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", k);
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", k); document.body.style.overflow = old; };
  }, []);
  const p = PACKAGES.find((x) => x.id === pkg);
  const next = () => { if (!venue) return setErr("Please choose a public venue."); setErr(""); setStep(2); };
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const send = (e) => {
    e.preventDefault();
    if (!f.name.trim()) return setErr("Please enter your name.");
    if (!/^[6-9]\d{9}$/.test(f.phone)) return setErr("Enter a valid 10-digit mobile number.");
    if (!f.date || f.date < today) return setErr("Please choose today or a later date.");
    if (!f.time) return setErr("Please choose a time.");
    if (!f.agree) return setErr("Please confirm the platonic, public-place meeting.");
    setErr("");
    const m = ["XtraCompanion in-person booking", "Name: " + f.name.trim(), "Phone: " + f.phone, "City: " + city, "Package: " + p.name + " (" + p.hours + ", " + rupee(p.price) + ")", "Public venue: " + venue, "Date: " + f.date + " at " + f.time, f.note.trim() ? "Note: " + f.note.trim() : null].filter(Boolean).join("\n");
    if (WA) window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(m), "_blank");
    setMsg(m); setStep(3);
  };
  return (
    <div className="ov" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal" role="dialog" aria-modal="true" aria-label="Reserve a companion visit">
        <div className="mhead">
          <div><h2>Reserve a companion visit</h2><small>Now in Delhi and Noida</small></div>
          <button className="mx" onClick={onClose} aria-label="Close">✕</button>
        </div>
        {step === 1 && (
          <div className="mbody">
            <h3>1. Select your city</h3>
            <div className="opts two">
              {CITIES.map((c) => <button key={c} className={"opt" + (city === c ? " on" : "")} onClick={() => { setCity(c); setVenue(""); }}><b>{c}</b></button>)}
            </div>
            <h3>2. Choose a package</h3>
            <div className="opts three">
              {PACKAGES.map((x) => <button key={x.id} className={"opt" + (pkg === x.id ? " on" : "")} onClick={() => setPkg(x.id)}><small>{x.name}</small><b>{rupee(x.price)}</b><small>{x.hours}</small></button>)}
            </div>
            <h3>3. Popular safe public venues ({city})</h3>
            <div className="vchips">
              {VENUES[city].map((v) => <button key={v} className={"opt chip" + (venue === v ? " on" : "")} onClick={() => setVenue(v)}>{v}</button>)}
            </div>
            {err && <p className="alert" role="alert">{err}</p>}
            <button className="btn big" onClick={next}>Continue to your details →</button>
          </div>
        )}
        {step === 2 && (
          <form className="mbody" onSubmit={send} noValidate>
            <p className="msum">{p.name} · {p.hours} · {rupee(p.price)}<br />{venue}, {city}</p>
            <div className="field"><label htmlFor="mn">Your name</label><input id="mn" autoComplete="name" value={f.name} onChange={set("name")} /></div>
            <div className="field"><label htmlFor="mp">Mobile number</label><input id="mp" inputMode="numeric" maxLength={10} autoComplete="tel" value={f.phone} onChange={set("phone")} /></div>
            <div className="row">
              <div className="field"><label htmlFor="md">Date</label><input id="md" type="date" min={today} value={f.date} onChange={set("date")} /></div>
              <div className="field"><label htmlFor="mt">Time</label><input id="mt" type="time" value={f.time} onChange={set("time")} /></div>
            </div>
            <div className="field"><label htmlFor="mo">Anything we should know? (optional)</label><textarea id="mo" rows={2} value={f.note} onChange={set("note")} /></div>
            <label className="agree"><input type="checkbox" checked={f.agree} onChange={(e) => setF({ ...f, agree: e.target.checked })} /> I understand this is a strictly platonic meeting at a public place.</label>
            {err && <p className="alert" role="alert">{err}</p>}
            <div className="acts"><button type="button" className="btn out" onClick={() => { setStep(1); setErr(""); }}>← Back</button><button className="btn" type="submit">{WA ? "Send on WhatsApp" : "Send request"}</button></div>
            {DEMO && !WA && <p className="hint">Demo: requests are not sent anywhere yet. Add your WhatsApp number in App.jsx (WA) to receive them.</p>}
          </form>
        )}
        {step === 3 && (
          <div className="mbody">
            <h3>Request ready</h3>
            <pre className="msumm">{msg}</pre>
            <p className="hint">{WA ? "WhatsApp opened with your request. Press send there to confirm." : "Booking by message is not connected yet."}</p>
            <div className="acts"><button className="btn" onClick={onClose}>Done</button></div>
          </div>
        )}
      </div>
    </div>
  );
}

const BOT_INTENTS = [
  { re: /(suicid|kill myself|end my life|hurt myself|self.?harm|want to die)/, a: () => "I’m really sorry you’re feeling this way. XtraCompanion is not a crisis service. Please call 112 now, or call Tele-MANAS at 14416 to speak with a trained counsellor. If someone is with you, please tell them how you feel." },
  { re: /^(hi+|hello|hey|namaste)\b/, a: () => "Hi! I can help with prices, packages, cities, venues, booking, safety and sign-up. What would you like to know?" },
  { re: /(package|coffee|movie|shopping|wedding|event|half.?day|full.?day)/, a: () => "In-person packages: " + PACKAGES.map((x) => x.name + " " + rupee(x.price) + " (" + x.hours + ")").join(", ") + ". Tap Book now to choose one." },
  { re: /(price|cost|rate|charge|fee|how much|kitn[ae]|paisa|daam|kimat|keemat|₹|\brs\b)/, a: () => "Prices per session: Private chat ₹499, Audio call ₹799, Video call ₹999. An in-person visit is ₹1,999, or choose a package from ₹499. Your first chat is free." },
  { re: /(venue|meet|public|mall|dlf|connaught|\bcp\b|khan market|lodhi|promenade|sector 18)/, a: () => "Meetings happen only at public places. Delhi: " + VENUES.Delhi.join(", ") + ". Noida: " + VENUES.Noida.join(", ") + "." },
  { re: /(city|cities|delhi|noida|location|area|available)/, a: () => "In-person visits are available in Delhi and Noida. Chat, audio and video calls work from anywhere." },
  { re: /(book|booking|reserve|appointment|kaise)/, a: () => "For an in-person visit, tap Book now, choose your city, a package and a public venue, then add your details. For chat, call or video, open Companions and tap Talk now." },
  { re: /(sign ?up|register|log ?in|otp|account)/, a: () => "Tap Sign up, enter your mobile number and the code you receive. Your first chat is free." },
  { re: /(dating|romantic|escort|girlfriend|boyfriend|\bsex)/, a: () => "XtraCompanion is strictly platonic. We do not provide dating, escort or sexual services, and romantic or inappropriate behaviour leads to removal." },
  { re: /(safe|safety|verif|background|trust|secure|privacy|private)/, a: () => "Meetings happen only at public places. Your phone number is never shared with a companion, and companions see only your first name. Romantic or inappropriate behaviour leads to removal." },
  { re: /(therap|doctor|medical|depress|counsel|clinic)/, a: () => "XtraCompanion is not therapy or medical care. Companions are trained listeners. If you need clinical help, please see a qualified professional." },
  { re: /(refund|cancel|reschedul|payment|\bpay\b|upi|card)/, a: () => "I don’t have details on payments, cancellations or refunds yet. Please use the Support page" + (WA ? " or message us on WhatsApp." : ".") },
  { re: /(contact|support|help|whatsapp|email)/, a: () => "You can find answers on the Support page" + (WA ? ", or message us on WhatsApp." : ".") },
  { re: /(free|first chat)/, a: () => "Yes, your first chat is free." },
  { re: /(thank|thanks|shukriya|dhanyavad)/, a: () => "You’re welcome!" },
  { re: /(what is|about|xtra|companion)/, a: () => "XtraCompanion lets you chat, call, video call or meet a trained listener at a public place in Delhi and Noida. It is not therapy and not a dating service." },
];
const BOT_FALLBACK = "I’m not sure about that yet. I can help with prices, packages, cities, venues, booking, safety and sign-up. For anything else, please use the Support page.";
function botReply(q) {
  const s = q.toLowerCase();
  const hit = BOT_INTENTS.find((i) => i.re.test(s));
  return hit ? hit.a() : BOT_FALLBACK;
}

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([{ from: "bot", t: "Hi! I’m the XtraCompanion helper. Ask me about prices, booking, cities, venues or safety." }]);
  const [text, setText] = useState("");
  const end = useRef(null);
  useEffect(() => { if (open && end.current) end.current.scrollIntoView({ block: "end" }); }, [msgs, open]);
  const ask = (q) => {
    const t = q.trim();
    if (!t) return;
    setMsgs((m) => [...m, { from: "me", t }]);
    setText("");
    setTimeout(() => setMsgs((m) => [...m, { from: "bot", t: botReply(t) }]), 350);
  };
  return (
    <>
      {open && (
        <div className="bot" role="dialog" aria-label="Chat assistant">
          <div className="bothead"><b>XtraCompanion helper</b><button onClick={() => setOpen(false)} aria-label="Close chat">✕</button></div>
          <div className="botmsgs" aria-live="polite">
            {msgs.map((m, i) => <div key={i} className={"bm " + (m.from === "bot" ? "fbot" : "fme")}>{m.t}</div>)}
            <div ref={end} />
          </div>
          <div className="botchips">
            {["Prices", "Packages", "Cities and venues", "How to book", "Is it safe?"].map((c) => <button key={c} onClick={() => ask(c)}>{c}</button>)}
          </div>
          <form className="botform" onSubmit={(e) => { e.preventDefault(); ask(text); }}>
            <input aria-label="Type your question" placeholder="Type your question" value={text} onChange={(e) => setText(e.target.value)} />
            <button className="btn" type="submit">Send</button>
          </form>
        </div>
      )}
      <button className="fab" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? "Close chat" : "Chat with us"}</button>
    </>
  );
}

export default function App() {
  const { seg, params, qs } = useRoute();
  const [user, setUser] = useState(null);
  const [bookOpen, setBookOpen] = useState(false);
  useEffect(() => {
    const o = () => setBookOpen(true);
    window.addEventListener("openbook", o);
    return () => window.removeEventListener("openbook", o);
  }, []);
  const page = seg[0] || "home";
  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll("main section:not(.hero):not(.pagehead)"));
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.06 });
    els.forEach((el) => { el.classList.add("rv"); io.observe(el); });
    return () => io.disconnect();
  }, [page, seg[1]]);
  let view;
  if (page === "companions") view = <Companions mode={seg[1] || "all"} />;
  else if (page === "book") view = <Book params={params} key={qs} />;
  else if (page === "pricing") view = <PricingPage />;
  else if (page === "signup") view = <Signup setUser={setUser} />;
  else if (page === "account") view = <Account user={user} setUser={setUser} />;
  else if (page === "support") view = <SupportPage />;
  else if (page === "stories") view = <><PageHead title="Real people, real results" /><Stories full /></>;
  else if (page === "media") view = <><PageHead title="Media & Publications" /><Media full /></>;
  else if (page === "safety") view = <><PageHead title="Safety and boundaries" /><WhatIs /><Safety /></>;
  else view = <Home />;
  return (
    <>
      <Header user={user} />
      <main key={page}>{view}</main>
      <Footer />
      <Chatbot />
      {bookOpen && <BookingModal onClose={() => setBookOpen(false)} />}
    </>
  );
}

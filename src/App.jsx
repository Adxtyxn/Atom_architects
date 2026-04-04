import React, { useState, useEffect } from "react";
import { supabase } from './supabaseClient';

// ==========================================
// 1. GLOBAL STYLES & BRANDING
// ==========================================
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&family=Outfit:wght@400;500;700&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --void:   #000000;
      --stone:  #050505;
      --marble: #111111;
      --cloud:  #0a0a0a;
      --gold:   #e52b2b; /* RED accent */
      --gold2:  #ff4d4d;
      --ash:    #888888;
      --mist:   #333333;
      --smoke:  #ffffff; 
    }

    html { scroll-behavior: smooth; }
    body { font-family: 'Bricolage Grotesque', sans-serif; background: var(--stone); color: #ffffff; overflow-x: hidden; }

    .fd { font-family: 'Bricolage Grotesque', sans-serif; }
    .gnomon { font-family: 'Outfit', sans-serif; font-weight: 500; }

    @keyframes fadeUp   { from { opacity:0; transform:translateY(50px); } to { opacity:1; transform:translateY(0); } }
    @keyframes fadeIn   { from { opacity:0; } to { opacity:1; } }
    @keyframes scaleIn  { from { transform:scale(0.92); opacity:0; } to { transform:scale(1); opacity:1; } }

    .hw { display:block; opacity:0; transform:translateY(60px); animation:fadeUp 1s cubic-bezier(.16,1,.3,1) forwards; }
    .hs { opacity:0; animation:fadeIn 0.9s ease forwards; }

    .rv  { opacity:0; transform:translateY(38px); transition:opacity 0.85s cubic-bezier(.16,1,.3,1), transform 0.85s cubic-bezier(.16,1,.3,1); }
    .rvl { opacity:0; transform:translateX(-38px); transition:opacity 0.85s cubic-bezier(.16,1,.3,1), transform 0.85s cubic-bezier(.16,1,.3,1); }
    .rvr { opacity:0; transform:translateX(38px);  transition:opacity 0.85s cubic-bezier(.16,1,.3,1), transform 0.85s cubic-bezier(.16,1,.3,1); }
    .rv.on, .rvl.on, .rvr.on { opacity:1; transform:none; }

    .nl { position:relative; cursor:pointer; transition:color 0.3s; }
    .nl::after { content:''; position:absolute; bottom:-3px; left:0; width:0; height:1px; background:var(--gold); transition:width 0.35s cubic-bezier(.16,1,.3,1); }
    .nl:hover::after, .nl.act::after { width:100%; }

    .pc .pi { transition:transform 0.85s cubic-bezier(.16,1,.3,1); }
    .pc:hover .pi { transform:scale(1.06); }
    .pc .po { opacity:0; transition:opacity 0.4s ease; background:linear-gradient(to top, rgba(0,0,0,.9) 0%, rgba(0,0,0,.1) 60%, transparent 100%); }
    .pc:hover .po { opacity:1; }

    .bg { background:var(--gold); color:#fff; border:none; cursor:pointer; font-family:'Bricolage Grotesque'; letter-spacing:.14em; text-transform:uppercase; transition:background 0.3s, transform 0.2s; }
    .bg:hover { background:var(--gold2); transform:translateY(-1px); }
    .bo { background:transparent; cursor:pointer; font-family:'Bricolage Grotesque'; letter-spacing:.14em; text-transform:uppercase; transition:all 0.3s; }

    .ff { background:transparent; border:none; border-bottom:1px solid var(--mist); outline:none; width:100%; padding:12px 0; font-family:'Bricolage Grotesque'; font-size:15px; color:#fff; transition:border-color 0.3s; }
    .ff::placeholder { color:var(--ash); font-size:14px; }
    .ff:focus { border-bottom-color:var(--gold); }

    .fb.act { background:#fff!important; color:var(--void)!important; border-color:#fff!important; }

    .mbg { animation:fadeIn 0.28s ease; background:rgba(0,0,0,.95); backdrop-filter:blur(8px); }
    .mp  { animation:scaleIn 0.38s cubic-bezier(.16,1,.3,1); }

    ::-webkit-scrollbar        { width:3px; }
    ::-webkit-scrollbar-track  { background:var(--marble); }
    ::-webkit-scrollbar-thumb  { background:var(--gold); border-radius:2px; }

    .gl { width:48px; height:2px; background:var(--gold); }

    .dn-mob { display:flex; }
    .sh-mob { display:none!important; }

    @media (max-width:900px) {
      .dn-mob { display:none!important; }
      .sh-mob { display:flex!important; }
      .r2col { grid-template-columns:1fr!important; }
      .r3col { grid-template-columns:1fr!important; }
      .hpad  { padding-left:24px!important; padding-right:24px!important; }
      .r2col .imgcol { max-height:360px; }
    }
  `}</style>
);

// ==========================================
// 2. FALLBACK DATA 
// ==========================================
const DUMMY_PROJECTS = [
  {
    id: "dummy1", category: "Residential", year: "2023", title: "Cascade Residence", location: "Kochi, Kerala", area: "5,400 sq ft",
    cover: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
    imgs: ["https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80"],
    longDesc: "A flowing, terraced residence cascading down a hillside. (Add real projects in Admin Dashboard)"
  }
];

const FOUNDERS = [
  {
    id: "dummy1", name: "Arjun Menon", role: "Principal Architect",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    exp: "18+ Years", edu: "AA London", spec: "Structural Design",
    bio: "Arjun brings a rigorous structural sensibility to every project, exploring the intersection of material honesty and spatial poetry. (Add your real team in Supabase Database)",
  },
  {
    id: "dummy2", name: "Priya Nair", role: "Design Director",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    exp: "15+ Years", edu: "Harvard GSD", spec: "Bioclimatic Design",
    bio: "Priya leads the studio's design vision with a focus on culture-rooted, climate-responsive architecture. (Add your real team in Supabase Database)",
  }
];

// ==========================================
// 3. UTILITY HOOKS
// ==========================================
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".rv, .rvl, .rvr");
    const io = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("on"); }),
      { threshold: 0.1 }
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  return scrolled;
}

// ==========================================
// 4. SHARED COMPONENTS
// ==========================================
function Navbar({ page, go }) {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);

  const LINKS = [
    { id: "home", label: "Home" },
    { id: "founders", label: "Founders" },
    { id: "gallery", label: "Projects" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
      background: scrolled || open ? "rgba(0,0,0,.97)" : "transparent",
      backdropFilter: scrolled ? "blur(14px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(255,255,255,.05)" : "none",
      transition: "background .45s ease, border-color .45s ease",
    }}>
      {/* Changes made here:
        - Increased height to 90
        - Made sure justifyContent is 'space-between'
      */}
      <div style={{ maxWidth: 1440, margin: "0 auto", height: 90, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 48px" }} className="hpad">

        {/* BIGGER LOGO */}
        <div style={{ cursor: "pointer", display: "flex", alignItems: "center" }} onClick={() => go("home")}>
          <img src="/asdxfc.png" alt="Studio Logo" style={{ height: "105px", width: "auto" }} />
        </div>

        {/* MENU TABS PUSHED TO THE RIGHT */}
        <div className="dn-mob" style={{ gap: 40, alignItems: "center", marginLeft: "auto" }}>
          {LINKS.map(l => (
            <span key={l.id} className={`nl${page === l.id ? " act" : ""}`}
              style={{ fontSize: 11, letterSpacing: ".16em", fontWeight: 500, textTransform: "uppercase", color: page === l.id ? "var(--gold)" : "#fff" }}
              onClick={() => { go(l.id); setOpen(false); }}>{l.label}</span>
          ))}
        </div>

      </div>
    </nav>
  );
}

function Footer({ go }) {
  const cols = [
    { head: "Navigation", items: [["home", "Home"], ["founders", "Founders"], ["gallery", "Projects"], ["contact", "Contact"]], link: true },
    { head: "Contact", items: [["", "12 Lakeview Complex"], ["", "Marine Drive, Kochi 682 001"], ["", ""], ["", "+91 98951 18746"], ["", "info@atomarch.com"]], link: false },
    { head: "Follow", items: [["", "Instagram"], ["", "LinkedIn"], ["", "Behance"], ["", "Pinterest"]], link: false },
  ];
  return (
    <footer style={{ background: "var(--void)", color: "#fff", padding: "80px 48px 40px", borderTop: "1px solid var(--mist)" }}>
      <div style={{ maxWidth: 1440, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: 48, marginBottom: 56 }} className="r3col">
          <div>
            {/* BIGGER LOGO IN FOOTER */}
            <div style={{ display: "flex", alignItems: "center", marginBottom: 20 }}>
              <img src="/asdxfc.png" alt="Studio Logo" style={{ height: "95px", width: "auto" }} />
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.85, color: "#666", maxWidth: 240 }}>Design as precision. Space as poetry. Every structure, an atom of a better world.</p>
          </div>
          {cols.map(col => (
            <div key={col.head}>
              <p style={{ fontSize: 9, letterSpacing: ".22em", color: "var(--gold)", textTransform: "uppercase", marginBottom: 20 }}>{col.head}</p>
              {col.items.map(([id, label], i) => label ? (
                <div key={i} style={{ fontSize: 13, color: "#777", marginBottom: 11, cursor: col.link ? "pointer" : "default", transition: "color .3s", lineHeight: 1.5 }}
                  onMouseEnter={e => { e.currentTarget.style.color = col.link ? "var(--gold)" : "#999"; }}
                  onMouseLeave={e => { e.currentTarget.style.color = "#777"; }}
                  onClick={() => col.link && go(id)}>{label}</div>
              ) : <div key={i} style={{ marginBottom: 8 }} />)}
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid var(--mist)", paddingTop: 22, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
          <p style={{ fontSize: 10.5, color: "#444", letterSpacing: ".04em" }}>© 2026 ATOM ARCHITECTS. ALL RIGHTS RESERVED.</p>
          <p style={{ fontSize: 10.5, color: "#333", cursor: "pointer" }} onClick={() => go("admin")}>Admin Login</p>
        </div>
      </div>
    </footer>
  );
}

// ==========================================
// 5. PUBLIC PAGES
// ==========================================
function HomePage({ go, projects }) {
  useReveal();
  const displayProjects = projects && projects.length > 0 ? projects : DUMMY_PROJECTS;

  return (
    <>
      <section style={{ minHeight: "100vh", background: "var(--void)", display: "flex", alignItems: "flex-end", position: "relative", overflow: "hidden" }}>

        {/* IMAGE MOVED TO THE RIGHT */}
        <div style={{ position: "absolute", top: 0, right: 0, bottom: 0, width: "60%" }}>
          <img src="/home.jpeg" alt="hero"
            style={{ width: "100%", height: "100%", objectFit: "cover", opacity: .35, filter: "grayscale(100%)" }} />

          {/* Gradient 1: Fades the left edge of the image into the black background */}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 40%)" }} />

          {/* Gradient 2: Fades the bottom of the image so the text stays readable */}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 70%)" }} />
        </div>

        <div style={{ position: "relative", padding: "0 60px 96px", maxWidth: 1440, width: "100%", margin: "0 auto" }} className="hpad">
          <div className="hs" style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28, animationDelay: "0.2s" }}>
            <div style={{ width: 44, height: 1, background: "var(--gold)" }} />
            <span style={{ fontSize: 10, letterSpacing: ".3em", color: "var(--gold)", fontWeight: 500, textTransform: "uppercase" }}>Architecture · Interiors · Urban Design</span>
          </div>

          <h1 className="fd" style={{ color: "#fff", lineHeight: .9, marginBottom: 44 }}>
            {["Spaces", "That", "Endure."].map((w, i) => (
              <span key={w} className="hw" style={{ fontSize: "clamp(72px,12vw,158px)", fontWeight: 300, letterSpacing: "-.02em", animationDelay: `${.18 * i}s` }}>{w}</span>
            ))}
          </h1>
          <button className="bg hs" style={{ padding: "15px 36px", fontSize: 11, borderRadius: 0, fontWeight: 500, animationDelay: "1s" }} onClick={() => go("gallery")}>
            View Projects
          </button>
        </div>
      </section>

      <section style={{ padding: "120px 60px", background: "var(--stone)" }} className="hpad">
        <div style={{ maxWidth: 1440, margin: "0 auto" }}>
          <div className="rv" style={{ marginBottom: 60 }}>
            <h2 className="fd" style={{ fontSize: "clamp(40px,6vw,72px)", fontWeight: 400, color: "#fff" }}>Featured Projects</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 3 }} className="r2col">
            {displayProjects.slice(0, 3).map((p, i) => (
              <div key={p.id} className="pc rv" style={{ position: "relative", overflow: "hidden", cursor: "pointer", aspectRatio: "4/5", transitionDelay: `${i * .13}s` }}
                onClick={() => go("gallery")}>
                <img className="pi" src={p.cover} alt={p.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <div className="po" style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 28 }}>
                  <h3 className="fd" style={{ fontSize: 28, fontWeight: 400, color: "#fff" }}>{p.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function FoundersPage({ founders }) {
  useReveal();
  const displayFounders = founders && founders.length > 0 ? founders : FOUNDERS;

  return (
    <>
      <section style={{ background: "var(--void)", paddingTop: 100, minHeight: "45vh", display: "flex", alignItems: "flex-end", position: "relative", overflow: "hidden" }}>

        {/* === NEW TOP RIGHT SHADING EFFECT === */}
        <div style={{
          position: "absolute",
          top: -150,
          right: -150,
          width: 500,
          height: 500,
          background: "var(--gold)",
          filter: "blur(140px)",
          opacity: 0.25,
          pointerEvents: "none",
          zIndex: 0
        }} />

        {/* Note: Added zIndex: 1 here so the text stays above the glow */}
        <div style={{ position: "relative", padding: "0 60px 80px", maxWidth: 1440, width: "100%", margin: "0 auto", zIndex: 1 }} className="hpad">
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 18 }}>
            <div className="gl" /><span style={{ fontSize: 9.5, letterSpacing: ".3em", color: "var(--gold)", textTransform: "uppercase" }}>The Minds Behind ATOM</span>
          </div>
          <h1 className="fd" style={{ fontSize: "clamp(54px,10vw,128px)", fontWeight: 300, color: "#fff", lineHeight: .88, letterSpacing: "-.02em" }}>
            Our<br />Founders
          </h1>
        </div>
      </section>

      <section style={{ background: "var(--stone)", padding: "100px 60px" }} className="hpad">
        <div style={{ maxWidth: 1440, margin: "0 auto", display: "flex", flexDirection: "column", gap: 120 }}>
          {displayFounders.map((f, i) => {
            const left = i % 2 === 0;
            return (
              <div key={f.id || i} className="rv" style={{ display: "grid", gridTemplateColumns: "400px 1fr", gap: 80, alignItems: "start", direction: left ? "ltr" : "rtl" }}>
                <div style={{ position: "relative", direction: "ltr" }}>
                  <img src={f.img} alt={f.name} style={{ width: "100%", height: 560, objectFit: "cover", objectPosition: "top", display: "block", filter: "grayscale(30%)" }} />
                  <div style={{ position: "absolute", [left ? "bottom" : "top"]: -18, [left ? "left" : "right"]: -18, width: 72, height: 72, border: "2px solid var(--gold)", zIndex: -1 }} />
                </div>
                <div style={{ paddingTop: 16, direction: "ltr" }}>
                  <div className="fd" style={{ fontSize: 80, fontWeight: 300, color: "var(--mist)", lineHeight: 1, marginBottom: 4 }}>{String(i + 1).padStart(2, "0")}</div>
                  <h2 className="fd" style={{ fontSize: "clamp(34px,3.5vw,48px)", fontWeight: 400, color: "#fff", lineHeight: 1, letterSpacing: "-.01em", marginBottom: 8 }}>{f.name}</h2>
                  <p style={{ fontSize: 10, letterSpacing: ".16em", color: "var(--gold)", textTransform: "uppercase", marginBottom: 32 }}>{f.role}</p>
                  <p style={{ fontSize: 15, lineHeight: 1.9, color: "var(--ash)", maxWidth: 500, marginBottom: 40 }}>{f.bio}</p>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24, borderTop: "1px solid var(--mist)", paddingTop: 32 }}>
                    {[["Experience", f.exp], ["Education", f.edu], ["Speciality", f.spec]].map(([k, v]) => (
                      <div key={k}>
                        <p style={{ fontSize: 9, letterSpacing: ".22em", color: "var(--gold)", textTransform: "uppercase", marginBottom: 8 }}>{k}</p>
                        <p style={{ fontSize: 13, color: "#fff", fontWeight: 500, lineHeight: 1.5 }}>{v}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section style={{ background: "var(--void)", padding: "88px 60px", textAlign: "center", borderTop: "1px solid var(--mist)" }} className="hpad">
        <div className="rv" style={{ maxWidth: 580, margin: "0 auto" }}>
          <p style={{ fontSize: 9.5, letterSpacing: ".26em", color: "var(--gold)", textTransform: "uppercase", marginBottom: 20 }}>The Full Team</p>
          <h2 className="fd" style={{ fontSize: "clamp(34px,5vw,52px)", fontWeight: 400, color: "#fff", marginBottom: 20, lineHeight: 1.05 }}>45 architects, one vision.</h2>
          <p style={{ fontSize: 14, lineHeight: 1.85, color: "var(--ash)" }}>
            Behind our founders, ATOM is made up of architects, designers, technical specialists, and researchers who bring extraordinary dedication to every project.
          </p>
        </div>
      </section>
    </>
  );
}
function ContactPage() {
  useReveal();
  const [form, setForm] = useState({ name: "", email: "", type: "", message: "" });
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
  };

  const INFO = [
    { label: "Studio", lines: ["12 Lakeview Complex, Marine Drive", "Kochi, Kerala 682 001"] },
    { label: "Phone", lines: ["+91 7736856356", "+91 8301848746"] },
    { label: "Email", lines: ["info@atomarch.com", "projects@atomarch.com"] },
    { label: "Hours", lines: ["Mon – Fri: 9 AM – 7 PM", "Saturday: 10 AM – 4 PM"] },
  ];

  return (
    <>
      <section style={{ background: "var(--void)", paddingTop: 100, minHeight: "45vh", display: "flex", alignItems: "flex-end", position: "relative", overflow: "hidden" }}>
        <img src="https://images.unsplash.com/photo-1505409859467-3a796fd5798e?auto=format&fit=crop&w=1400&q=80" alt=""
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: .15, filter: "grayscale(100%)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,.3) 100%)" }} />

        <div style={{ position: "relative", padding: "0 60px 80px", maxWidth: 1440, width: "100%", margin: "0 auto" }} className="hpad">
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 18 }}>
            <div className="gl" /><span style={{ fontSize: 9.5, letterSpacing: ".3em", color: "var(--gold)", textTransform: "uppercase" }}>Get in Touch</span>
          </div>
          <h1 className="fd" style={{ fontSize: "clamp(54px,10vw,120px)", fontWeight: 300, color: "#fff", lineHeight: .88, letterSpacing: "-.02em" }}>
            Let's Talk<br />Architecture.
          </h1>
        </div>
      </section>

      <section style={{ background: "var(--stone)", padding: "100px 60px" }} className="hpad">
        <div style={{ maxWidth: 1440, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 96, alignItems: "start" }} className="r2col">
          <div className="rvl">
            <h2 className="fd" style={{ fontSize: "clamp(30px,3vw,44px)", fontWeight: 400, color: "#fff", marginBottom: 12, lineHeight: 1.1 }}>Visit our studio<br />or reach us online.</h2>
            <p style={{ fontSize: 14, lineHeight: 1.85, color: "var(--ash)", marginBottom: 52, maxWidth: 360 }}>
              We welcome conversations about upcoming projects, collaborations, and ideas. Drop us a message or come see us in Kochi.
            </p>
            {INFO.map(item => (
              <div key={item.label} style={{ marginBottom: 32, paddingBottom: 32, borderBottom: "1px solid var(--mist)" }}>
                <p style={{ fontSize: 8.5, letterSpacing: ".22em", color: "var(--gold)", textTransform: "uppercase", marginBottom: 10 }}>{item.label}</p>
                {item.lines.map((l, i) => <p key={i} style={{ fontSize: 14, color: "#fff", lineHeight: 1.7, fontWeight: i === 0 ? 500 : 400 }}>{l}</p>)}
              </div>
            ))}
          </div>

          <div className="rvr">
            {sent ? (
              <div style={{ textAlign: "center", padding: "80px 40px", background: "var(--void)", border: "1px solid var(--mist)" }}>
                <div style={{ width: 58, height: 58, borderRadius: "50%", background: "var(--gold)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px", fontSize: 22, color: "#fff", fontWeight: 600 }}>✓</div>
                <h3 className="fd" style={{ fontSize: 34, fontWeight: 400, color: "#fff", marginBottom: 14 }}>Message Sent</h3>
                <p style={{ fontSize: 14, color: "var(--ash)", lineHeight: 1.8 }}>Thank you for reaching out. Our team will respond shortly.</p>
                <button style={{ marginTop: 32, padding: "12px 32px", fontSize: 11, letterSpacing: ".15em", textTransform: "uppercase", fontWeight: 500, border: "1px solid #fff", background: "transparent", color: "#fff", cursor: "pointer" }}
                  onClick={() => { setSent(false); setForm({ name: "", email: "", type: "", message: "" }); }}>
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={submit} style={{ background: "var(--void)", padding: "52px 48px", border: "1px solid var(--mist)" }}>
                <h3 style={{ fontSize: 16, fontWeight: 500, color: "#fff", letterSpacing: "-.01em", marginBottom: 40 }}>Send us a message</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 28px" }}>
                  <div style={{ marginBottom: 32 }}>
                    <label style={{ fontSize: 9, letterSpacing: ".2em", color: "var(--ash)", textTransform: "uppercase", display: "block", marginBottom: 4 }}>Full Name *</label>
                    <input className="ff" type="text" placeholder="Your name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
                  </div>
                  <div style={{ marginBottom: 32 }}>
                    <label style={{ fontSize: 9, letterSpacing: ".2em", color: "var(--ash)", textTransform: "uppercase", display: "block", marginBottom: 4 }}>Email *</label>
                    <input className="ff" type="email" placeholder="your@email.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required />
                  </div>
                </div>
                <div style={{ marginBottom: 32 }}>
                  <label style={{ fontSize: 9, letterSpacing: ".2em", color: "var(--ash)", textTransform: "uppercase", display: "block", marginBottom: 4 }}>Project Type</label>
                  <select className="ff" value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))} style={{ background: "var(--void)" }}>
                    <option value="">Select enquiry type</option>
                    <option value="Residential">Residential Design</option>
                    <option value="Commercial">Commercial Project</option>
                    <option value="Interior">Interior Design</option>
                    <option value="General">General Enquiry</option>
                  </select>
                </div>
                <div style={{ marginBottom: 40 }}>
                  <label style={{ fontSize: 9, letterSpacing: ".2em", color: "var(--ash)", textTransform: "uppercase", display: "block", marginBottom: 4 }}>Your Message *</label>
                  <textarea className="ff" placeholder="Tell us about your project..." rows={5} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} style={{ resize: "vertical" }} required />
                </div>
                <button className="bg" type="submit" style={{ width: "100%", padding: 17, fontSize: 11, borderRadius: 0, fontWeight: 500 }}>
                  Send Message →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

function GalleryPage({ projects }) {
  useReveal();
  const [filter, setFilter] = useState("All");
  const [modal, setModal] = useState(null);
  const [imgIdx, setImgIdx] = useState(0);

  const displayProjects = projects && projects.length > 0 ? projects : DUMMY_PROJECTS;
  const shown = filter === "All" ? displayProjects : displayProjects.filter(p => p.category === filter);

  useEffect(() => {
    if (modal) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [modal]);

  return (
    <>
      <section style={{ background: "var(--void)", paddingTop: 120, minHeight: "40vh", paddingBottom: 40 }}>
        <div style={{ padding: "0 60px", maxWidth: 1440, width: "100%", margin: "0 auto" }} className="hpad">
          <h1 className="fd rv" style={{ fontSize: "clamp(54px,10vw,128px)", color: "#fff", lineHeight: .88 }}>Projects</h1>
        </div>
      </section>

      <section style={{ background: "var(--stone)", padding: "36px 60px 0" }} className="hpad">
        <div style={{ maxWidth: 1440, margin: "0 auto", display: "flex", gap: 4, flexWrap: "wrap" }}>
          {["All", "Residential", "Commercial", "Interior"].map(cat => (
            <button key={cat} onClick={() => setFilter(cat)} className={`fb bo${filter === cat ? " act" : ""}`}
              style={{ padding: "10px 22px", fontSize: 10.5, letterSpacing: ".15em", textTransform: "uppercase", border: "1px solid var(--mist)", color: "var(--ash)", borderRadius: 0, marginBottom: 16 }}>
              {cat}
            </button>
          ))}
        </div>
      </section>

      <section style={{ background: "var(--stone)", padding: "4px 60px 100px" }} className="hpad">
        <div style={{ maxWidth: 1440, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 3 }} className="r2col">
          {shown.map((p, i) => (
            <div key={p.id} className="pc rv" style={{ position: "relative", overflow: "hidden", cursor: "pointer", aspectRatio: "4/3", transitionDelay: `${(i % 3) * .1}s` }} onClick={() => { setModal(p); setImgIdx(0); }}>
              <img className="pi" src={p.cover} alt={p.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              <div className="po" style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 28 }}>
                <p style={{ fontSize: 9, letterSpacing: ".2em", color: "var(--gold)", textTransform: "uppercase", marginBottom: 7 }}>{p.category}</p>
                <h3 className="fd" style={{ fontSize: 26, color: "#fff" }}>{p.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {modal && (
        <div className="mbg" style={{ position: "fixed", inset: 0, zIndex: 400, overflowY: "auto", display: "flex", justifyContent: "center", alignItems: "flex-start", padding: "32px 20px" }} onClick={e => { if (e.target === e.currentTarget) setModal(null); }}>
          <div className="mp" style={{ background: "var(--cloud)", maxWidth: 1060, width: "100%", position: "relative" }}>
            <button onClick={() => setModal(null)} style={{ position: "absolute", top: 16, right: 16, zIndex: 10, background: "rgba(0,0,0,.8)", border: "none", color: "#fff", width: 44, height: 44, fontSize: 22, cursor: "pointer" }}>×</button>
            <div style={{ aspectRatio: "16/9", overflow: "hidden", position: "relative" }}>
              <img src={modal.imgs ? modal.imgs[imgIdx] : modal.cover} alt={modal.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div style={{ padding: "40px 48px 52px" }}>
              <h2 className="fd" style={{ fontSize: 40, color: "#fff", marginBottom: 10 }}>{modal.title}</h2>
              <p style={{ fontSize: 15, color: "var(--ash)" }}>{modal.longDesc}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// ==========================================
// 6. ADMIN PAGES
// ==========================================
function AdminLogin({ go, setSession }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError(error.message);
    else { setSession(data.session); go("dashboard"); }
  };

  return (
    <div style={{ height: "100vh", background: "var(--void)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <form onSubmit={handleLogin} style={{ background: "var(--stone)", padding: "40px", width: "100%", maxWidth: "400px", border: "1px solid var(--mist)" }}>
        <h2 className="fd" style={{ color: "#fff", marginBottom: "30px", fontSize: "32px" }}>Admin Access</h2>
        {error && <p style={{ color: "var(--gold)", fontSize: "13px", marginBottom: "15px" }}>{error}</p>}
        <input className="ff" type="email" placeholder="Admin Email" value={email} onChange={e => setEmail(e.target.value)} style={{ marginBottom: "20px" }} />
        <input className="ff" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} style={{ marginBottom: "30px" }} />
        <button className="bg" type="submit" style={{ width: "100%", padding: "15px", cursor: "pointer" }}>Login</button>
      </form>
    </div>
  );
}

function AdminDashboard({ go, setSession }) {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const fetchProjects = async () => {
      const { data, error } = await supabase.from('projects').select('*').order('created_at', { ascending: false });
      if (!error && data) setProjects(data);
    };
    fetchProjects();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this project?")) return;
    const { error } = await supabase.from('projects').delete().eq('id', id);
    if (!error) setProjects(projects.filter(p => p.id !== id));
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setSession(null);
    go("home");
  };

  return (
    <div style={{ background: "var(--void)", minHeight: "100vh", padding: "60px", color: "#fff" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "40px" }}>
        <h1 className="fd" style={{ fontSize: "40px" }}>Admin Dashboard</h1>
        <button onClick={handleLogout} style={{ padding: "10px 20px", background: "var(--mist)", color: "#fff", border: "none", cursor: "pointer" }}>Logout</button>
      </div>

      <div style={{ background: "var(--stone)", padding: "30px", border: "1px solid var(--mist)" }}>
        <table style={{ width: "100%", textAlign: "left", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid var(--ash)" }}>
              <th style={{ padding: "10px" }}>Title</th>
              <th>Category</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map(p => (
              <tr key={p.id} style={{ borderBottom: "1px solid var(--mist)" }}>
                <td style={{ padding: "15px 10px" }}>{p.title}</td>
                <td>{p.category}</td>
                <td>
                  <button onClick={() => handleDelete(p.id)} style={{ color: "var(--gold)", cursor: "pointer", background: "none", border: "none" }}>Delete</button>
                </td>
              </tr>
            ))}
            {projects.length === 0 && (
              <tr><td colSpan="3" style={{ padding: "20px", textAlign: "center", color: "var(--ash)" }}>No projects found in database.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ==========================================
// 7. MAIN APP COMPONENT
// ==========================================
export default function App() {
  const [page, setPage] = useState("home");
  const [session, setSession] = useState(null);

  const [dbProjects, setDbProjects] = useState([]);
  const [dbFounders, setDbFounders] = useState([]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => setSession(session));
    supabase.auth.onAuthStateChange((_event, session) => setSession(session));

    const fetchPublicData = async () => {
      console.log("Attempting to fetch from Supabase...");

      const { data: projData, error: projError } = await supabase.from('projects').select('*');
      if (projError) console.error("Projects Error:", projError.message);
      if (projData) setDbProjects(projData);

      const { data: foundData, error: foundError } = await supabase.from('founders').select('*');
      if (foundError) console.error("Founders Error:", foundError.message);
      if (foundData) setDbFounders(foundData);
    };

    fetchPublicData();
  }, []);

  const go = (p) => {
    setPage(p);
    setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 10);
  };

  const renderPage = () => {
    switch (page) {
      case "home": return <HomePage go={go} projects={dbProjects} />;
      case "founders": return <FoundersPage founders={dbFounders} />;
      case "gallery": return <GalleryPage projects={dbProjects} />;
      case "contact": return <ContactPage />;
      case "admin": return session ? <AdminDashboard go={go} setSession={setSession} /> : <AdminLogin go={go} setSession={setSession} />;
      case "dashboard": return session ? <AdminDashboard go={go} setSession={setSession} /> : <AdminLogin go={go} setSession={setSession} />;
      default: return <HomePage go={go} projects={dbProjects} />;
    }
  };

  const isAdminPage = page === "admin" || page === "dashboard";

  return (
    <>
      <GlobalStyles />
      {!isAdminPage && <Navbar page={page} go={go} />}
      <main>{renderPage()}</main>
      {!isAdminPage && <Footer go={go} />}
    </>
  );
}

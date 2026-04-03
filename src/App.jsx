import { useState, useEffect, useRef } from "react";

/* ════════════════════════════════════════════════════
   ATOM ARCHITECTS — Premium Architecture Portfolio
   React + Tailwind CSS | Single-file Frontend
   ════════════════════════════════════════════════════ */

// ── Global Styles & Font Injection ─────────────────
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Outfit:wght@300;400;500;600&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --void:   #08080a;
      --stone:  #f2ebe0;
      --marble: #e4dbd0;
      --cloud:  #f8f4ef;
      --gold:   #c8a87a;
      --gold2:  #e2c99b;
      --ash:    #7a7268;
      --mist:   #b8b0a4;
      --smoke:  #3a3530;
    }

    html { scroll-behavior: smooth; }

    body {
      font-family: 'Outfit', sans-serif;
      background: var(--stone);
      color: var(--void);
      overflow-x: hidden;
    }

    .fd { font-family: 'Cormorant Garamond', serif; }

    /* ── Keyframes ── */
    @keyframes fadeUp   { from { opacity:0; transform:translateY(50px); } to { opacity:1; transform:translateY(0); } }
    @keyframes fadeIn   { from { opacity:0; } to { opacity:1; } }
    @keyframes slideL   { from { opacity:0; transform:translateX(-50px); } to { opacity:1; transform:translateX(0); } }
    @keyframes slideR   { from { opacity:0; transform:translateX(50px);  } to { opacity:1; transform:translateX(0); } }
    @keyframes scaleIn  { from { transform:scale(0.92); opacity:0; } to { transform:scale(1); opacity:1; } }

    /* Hero word-by-word animation */
    .hw { display:block; opacity:0; transform:translateY(60px); animation:fadeUp 1s cubic-bezier(.16,1,.3,1) forwards; }
    .hs { opacity:0; animation:fadeIn 0.9s ease forwards; }

    /* Scroll-reveal */
    .rv  { opacity:0; transform:translateY(38px); transition:opacity 0.85s cubic-bezier(.16,1,.3,1), transform 0.85s cubic-bezier(.16,1,.3,1); }
    .rvl { opacity:0; transform:translateX(-38px); transition:opacity 0.85s cubic-bezier(.16,1,.3,1), transform 0.85s cubic-bezier(.16,1,.3,1); }
    .rvr { opacity:0; transform:translateX(38px);  transition:opacity 0.85s cubic-bezier(.16,1,.3,1), transform 0.85s cubic-bezier(.16,1,.3,1); }
    .rv.on, .rvl.on, .rvr.on { opacity:1; transform:none; }

    /* Nav underline */
    .nl { position:relative; cursor:pointer; transition:color 0.3s; }
    .nl::after { content:''; position:absolute; bottom:-3px; left:0; width:0; height:1px; background:var(--gold); transition:width 0.35s cubic-bezier(.16,1,.3,1); }
    .nl:hover::after, .nl.act::after { width:100%; }

    /* Project card hover */
    .pc .pi { transition:transform 0.85s cubic-bezier(.16,1,.3,1); }
    .pc:hover .pi { transform:scale(1.06); }
    .pc .po { opacity:0; transition:opacity 0.4s ease; background:linear-gradient(to top, rgba(8,8,10,.9) 0%, rgba(8,8,10,.1) 60%, transparent 100%); }
    .pc:hover .po { opacity:1; }

    /* Buttons */
    .bg { background:var(--gold); color:#fff; border:none; cursor:pointer; font-family:'Outfit'; letter-spacing:.14em; text-transform:uppercase; transition:background 0.3s, transform 0.2s; }
    .bg:hover { background:#b5945f; transform:translateY(-1px); }
    .bo { background:transparent; cursor:pointer; font-family:'Outfit'; letter-spacing:.14em; text-transform:uppercase; transition:all 0.3s; }

    /* Form fields */
    .ff { background:transparent; border:none; border-bottom:1px solid var(--mist); outline:none; width:100%; padding:12px 0; font-family:'Outfit'; font-size:15px; color:var(--void); transition:border-color 0.3s; }
    .ff::placeholder { color:var(--ash); font-size:14px; }
    .ff:focus { border-bottom-color:var(--gold); }

    /* Gallery filter */
    .fb.act { background:var(--void)!important; color:var(--stone)!important; border-color:var(--void)!important; }

    /* Modal */
    .mbg { animation:fadeIn 0.28s ease; background:rgba(8,8,10,.9); backdrop-filter:blur(8px); }
    .mp  { animation:scaleIn 0.38s cubic-bezier(.16,1,.3,1); }

    /* Mobile menu slide */
    .mm  { animation:fadeIn 0.22s ease; }

    /* Scrollbar */
    ::-webkit-scrollbar        { width:3px; }
    ::-webkit-scrollbar-track  { background:var(--marble); }
    ::-webkit-scrollbar-thumb  { background:var(--gold); border-radius:2px; }

    /* Gold line */
    .gl { width:48px; height:2px; background:var(--gold); }

    /* ── Responsive ── */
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

    @media (max-width:600px) {
      .hpad { padding-left:16px!important; padding-right:16px!important; }
      .modal-inner { padding:24px!important; }
    }
  `}</style>
);

/* ══════════════════════════════════════════
   DATA — Projects, Founders
══════════════════════════════════════════ */

const PROJECTS = [
  {
    id: 1, category: "Residential", year: "2023",
    title: "Cascade Residence",
    location: "Kochi, Kerala", area: "5,400 sq ft",
    cover: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
    imgs: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    ],
    desc: "A flowing, terraced residence cascading down a hillside, blending seamlessly with the natural topography of Kerala's verdant outskirts.",
    long: "Built on a steeply sloping plot, Cascade Residence descends organically across four distinct levels, each terrace becoming a generous outdoor living extension. The material palette — raw concrete, teak wood, and locally sourced laterite stone — reflects Kerala's architectural heritage while embracing contemporary minimalism. Floor-to-ceiling glazing on every level frames sweeping panoramas of the Western Ghats, dissolving the boundary between shelter and landscape."
  },
  {
    id: 2, category: "Commercial", year: "2022",
    title: "Vertex Tower",
    location: "Bengaluru, Karnataka", area: "1,20,000 sq ft",
    cover: "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=800&q=80",
    imgs: [
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&w=1200&q=80",
    ],
    desc: "A 28-storey mixed-use commercial tower with a distinctive angled glass facade that refracts sunlight into ever-shifting interior patterns.",
    long: "Vertex Tower redefines the Bengaluru skyline with its bold geometric stance. The triangulated glass facade is not merely aesthetic — it's a passive solar strategy, angled to minimise heat gain while maximising natural light diffusion into open-plan interiors. The tower houses tech offices, a sky lounge on level 25, and a vibrant public plaza at its base designed to activate street life through the day."
  },
  {
    id: 3, category: "Interior", year: "2023",
    title: "The Mehta Suite",
    location: "Mumbai, Maharashtra", area: "3,200 sq ft",
    cover: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80",
    imgs: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
    ],
    desc: "A penthouse interior defined by restrained luxury — warm travertine, smoked oak panelling, and bespoke bronze fixtures compose a serene urban sanctuary.",
    long: "The Mehta Suite demanded a language of quiet opulence. Travertine slabs flow from floor to ceiling in the living zone, while custom-milled oak cabinetry wraps the private quarters. Bronze is used sparingly but precisely — in door hardware, light fixtures, and shelving brackets — creating warm focal points against the neutral palette. Every piece of furniture was either custom designed or sourced from Italian craft studios."
  },
  {
    id: 4, category: "Residential", year: "2024",
    title: "Horizon Villa",
    location: "North Goa", area: "6,800 sq ft",
    cover: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80",
    imgs: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    ],
    desc: "A beachfront villa where architecture dissolves into landscape — retractable walls and infinity edges mirroring the Arabian Sea.",
    long: "Horizon Villa exists in perpetual dialogue with the ocean. Positioned metres from Goa's northern coastline, the structure is designed to be permeable — retractable glass walls on three sides erase the boundary between interior and exterior. The infinity pool and sunken lounge are oriented to frame the sunset precisely, while the elevated master suite captures 270° panoramic views. Materials were chosen to weather beautifully: board-formed concrete, natural teak, and sea-washed stone."
  },
  {
    id: 5, category: "Commercial", year: "2022",
    title: "The Lattice",
    location: "Chennai, Tamil Nadu", area: "45,000 sq ft",
    cover: "https://images.unsplash.com/photo-1464146072230-91cabc968266?auto=format&fit=crop&w=800&q=80",
    imgs: [
      "https://images.unsplash.com/photo-1464146072230-91cabc968266?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
    ],
    desc: "A cultural centre whose perforated terracotta screen facade draws from Dravidian temple geometry, filtering harsh Chennai sunlight into intricate interior patterns.",
    long: "The Lattice is rooted in place and culture. Its primary skin is a parametrically designed terracotta brise-soleil, each element derived from the geometric vocabulary of Dravidian temple architecture. This creates a living facade that changes with the sun's angle — casting shifting shadows across the public galleries within. The centre houses an art gallery, performance space, public library, and a central open courtyard that functions as the city's new civic living room."
  },
  {
    id: 6, category: "Interior", year: "2024",
    title: "Monolith Studios",
    location: "Hyderabad, Telangana", area: "900 sq ft each",
    cover: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
    imgs: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80",
    ],
    desc: "Twelve compact studio apartments reimagined as intelligent urban sanctuaries — every millimetre optimised, yet deeply generous in their lived experience.",
    long: "Monolith Studios answers a pressing urban challenge: how to make compact living feel expansive. Each 900 sq ft unit is organised around a central service core, freeing all four walls for living and working. Custom joinery conceals kitchen appliances, a murphy bed, and extensive storage, while the open perimeter feels light-filled and generous. A consistent material palette — pale concrete, white oak, black steel — gives the building a cohesive, gallery-like identity."
  },
];

const FOUNDERS = [
  {
    id: 1,
    name: "Arjun Menon",
    role: "Principal Architect & Co-Founder",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    exp: "18+ Years", edu: "AA London · SPA Delhi", spec: "Structural Design",
    bio: "With 18 years of practice spanning India and Europe, Arjun brings a rigorous structural sensibility to every project. Educated at the School of Planning & Architecture Delhi and the Architectural Association London, his work explores the intersection of material honesty and spatial poetry. He has led projects ranging from intimate private residences to large-scale civic institutions across South Asia.",
  },
  {
    id: 2,
    name: "Priya Nair",
    role: "Design Director & Co-Founder",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    exp: "15+ Years", edu: "NIT Calicut · Harvard GSD", spec: "Bioclimatic Design",
    bio: "Priya leads the studio's design vision with a focus on culture-rooted, climate-responsive architecture. Her research into vernacular building traditions of South India has shaped ATOM's signature approach of weaving local identity into contemporary form. Her work has been recognised in Architectural Digest India and at international design biennales.",
  },
  {
    id: 3,
    name: "Rahul Krishnan",
    role: "Technical Principal & Co-Founder",
    img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
    exp: "14+ Years", edu: "CEPT Ahmedabad · ETH Zurich", spec: "Parametric Design",
    bio: "Rahul oversees all technical delivery at ATOM, ensuring design ambition is matched by buildability and precision. His background spans parametric design, construction documentation, and project management at scale. He pioneered ATOM's computational design workflow, enabling the intricate facades and complex geometries that define the studio's most ambitious projects.",
  },
];

/* ══════════════════════════════════════════
   HOOKS
══════════════════════════════════════════ */

// Attach IntersectionObserver to all .rv, .rvl, .rvr elements
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".rv, .rvl, .rvr");
    const io = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("on"); }),
      { threshold: 0.1 }
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []); // runs once on mount
}

// Track scroll position for navbar
function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  return scrolled;
}

/* ══════════════════════════════════════════
   NAVBAR
══════════════════════════════════════════ */

function Navbar({ page, go }) {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);

  const LINKS = [
    { id: "home",     label: "Home" },
    { id: "about",    label: "About" },
    { id: "founders", label: "Founders" },
    { id: "gallery",  label: "Projects" },
    { id: "contact",  label: "Contact" },
  ];

  const nav = (id) => { go(id); setOpen(false); };

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
      background: scrolled || open ? "rgba(8,8,10,.97)" : "transparent",
      backdropFilter: scrolled ? "blur(14px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(200,168,122,.12)" : "none",
      transition: "background .45s ease, border-color .45s ease",
    }}>
      <div style={{ maxWidth: 1440, margin: "0 auto", height: 70, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 48px" }} className="hpad">

        {/* Wordmark */}
        <div className="fd" style={{ cursor: "pointer", lineHeight: 1 }} onClick={() => nav("home")}>
          <div style={{ fontSize: 21, fontWeight: 600, letterSpacing: ".2em", color: "#fff", lineHeight: 1 }}>ATOM</div>
          <div style={{ fontSize: 8, letterSpacing: ".36em", color: "var(--gold)", fontFamily: "'Outfit', sans-serif", fontWeight: 400 }}>ARCHITECTS</div>
        </div>

        {/* Desktop links */}
        <div className="dn-mob" style={{ gap: 40, alignItems: "center" }}>
          {LINKS.map(l => (
            <span key={l.id} className={`nl${page === l.id ? " act" : ""}`}
              style={{ fontSize: 11, letterSpacing: ".16em", fontWeight: 500, textTransform: "uppercase", color: page === l.id ? "var(--gold)" : "#fff" }}
              onClick={() => nav(l.id)}>{l.label}</span>
          ))}
          <button className="bg" style={{ padding: "10px 24px", fontSize: 10, borderRadius: 0, fontWeight: 500 }} onClick={() => nav("contact")}>
            Enquire
          </button>
        </div>

        {/* Hamburger */}
        <div className="sh-mob" style={{ cursor: "pointer", flexDirection: "column", gap: 5, padding: 8 }} onClick={() => setOpen(o => !o)}>
          {[0, 1, 2].map(i => (
            <div key={i} style={{
              width: i === 1 ? (open ? 0 : 18) : 26, height: 1.5, background: "#fff",
              transition: "all .3s",
              transform: open && i === 0 ? "rotate(45deg) translate(4px,4px)" : open && i === 2 ? "rotate(-45deg) translate(4px,-4px)" : "none",
              opacity: open && i === 1 ? 0 : 1,
            }} />
          ))}
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="mm" style={{ padding: "16px 48px 32px", borderTop: "1px solid rgba(200,168,122,.12)" }}>
          {LINKS.map(l => (
            <div key={l.id} className="fd" onClick={() => nav(l.id)}
              style={{ fontSize: 34, fontWeight: 300, color: page === l.id ? "var(--gold)" : "#fff", padding: "13px 0", borderBottom: "1px solid rgba(255,255,255,.06)", cursor: "pointer", letterSpacing: ".02em" }}>
              {l.label}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
}

/* ══════════════════════════════════════════
   FOOTER
══════════════════════════════════════════ */

function Footer({ go }) {
  const cols = [
    { head: "Navigation", items: [["home","Home"],["about","About"],["founders","Founders"],["gallery","Projects"],["contact","Contact"]], link: true },
    { head: "Contact",    items: [["","12 Lakeview Complex"],["","Marine Drive, Kochi 682 001"],["",""],["","+91 484 256 7890"],["","hello@atomarchitects.in"]], link: false },
    { head: "Follow",     items: [["","Instagram"],["","LinkedIn"],["","Behance"],["","Pinterest"]], link: false },
  ];
  return (
    <footer style={{ background: "var(--void)", color: "#fff", padding: "80px 48px 40px" }}>
      <div style={{ maxWidth: 1440, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: 48, marginBottom: 56 }} className="r3col">
          <div>
            <div className="fd" style={{ fontSize: 36, fontWeight: 600, letterSpacing: ".14em", lineHeight: 1 }}>ATOM</div>
            <div style={{ fontSize: 9, letterSpacing: ".36em", color: "var(--gold)", fontFamily: "'Outfit'", marginBottom: 20 }}>ARCHITECTS</div>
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
        <div style={{ borderTop: "1px solid rgba(255,255,255,.07)", paddingTop: 22, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
          <p style={{ fontSize: 10.5, color: "#444", letterSpacing: ".04em" }}>© 2024 ATOM ARCHITECTS. ALL RIGHTS RESERVED.</p>
          <p style={{ fontSize: 10.5, color: "#333" }}>Kochi · Bengaluru · Mumbai</p>
        </div>
      </div>
    </footer>
  );
}

/* ══════════════════════════════════════════
   PAGE — HOME
══════════════════════════════════════════ */

function HomePage({ go }) {
  useReveal();

  const STATS = [
    { n: "120+", l: "Projects Completed" },
    { n: "18",   l: "Years of Practice" },
    { n: "34",   l: "Design Awards" },
    { n: "9",    l: "Cities Across India" },
  ];

  const QUAD = [
    "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1494145904049-0dca59b4bbad?auto=format&fit=crop&w=500&q=80",
  ];

  return (
    <>
      {/* ── HERO ───────────────────────────────── */}
      <section style={{ minHeight: "100vh", background: "var(--void)", display: "flex", alignItems: "flex-end", position: "relative", overflow: "hidden" }}>
        <img src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1800&q=80" alt="hero"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: .3, filter: "grayscale(15%)" }} />

        {/* Layered gradients */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(8,8,10,.98) 0%, rgba(8,8,10,.35) 55%, rgba(8,8,10,.15) 100%)" }} />

        {/* Decorative verticals */}
        <div style={{ position: "absolute", top: 130, right: 80, width: 1, height: 200, background: "linear-gradient(to bottom, transparent, var(--gold), transparent)", opacity: .5 }} />
        <div style={{ position: "absolute", top: 180, right: 120, width: 1, height: 100, background: "linear-gradient(to bottom, transparent, var(--gold2), transparent)", opacity: .3 }} />

        <div style={{ position: "relative", padding: "0 60px 96px", maxWidth: 1440, width: "100%", margin: "0 auto" }} className="hpad">
          {/* Eyebrow */}
          <div className="hs" style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28, animationDelay: "0.2s" }}>
            <div style={{ width: 44, height: 1, background: "var(--gold)" }} />
            <span style={{ fontSize: 10, letterSpacing: ".3em", color: "var(--gold)", fontWeight: 500, textTransform: "uppercase" }}>Architecture · Interiors · Urban Design</span>
          </div>

          {/* Headline — word by word */}
          <h1 className="fd" style={{ color: "#fff", lineHeight: .9, marginBottom: 44 }}>
            {["Spaces", "That", "Endure."].map((w, i) => (
              <span key={w} className="hw" style={{ fontSize: "clamp(72px,12vw,158px)", fontWeight: 300, letterSpacing: "-.02em", animationDelay: `${.18 * i}s` }}>{w}</span>
            ))}
          </h1>

          {/* Subtitle + CTAs */}
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 32 }}>
            <p className="hs" style={{ color: "rgba(255,255,255,.5)", fontSize: 15, maxWidth: 420, lineHeight: 1.85, animationDelay: ".72s" }}>
              ATOM ARCHITECTS is a design practice rooted in material honesty, spatial clarity, and cultural identity — practising since 2006.
            </p>
            <div className="hs" style={{ display: "flex", gap: 12, flexWrap: "wrap", animationDelay: "1.1s" }}>
              <button className="bg" style={{ padding: "15px 36px", fontSize: 11, borderRadius: 0, fontWeight: 500 }} onClick={() => { go("gallery"); window.scrollTo(0, 0); }}>
                View Projects
              </button>
              <button className="bo" style={{ padding: "15px 36px", fontSize: 11, color: "#fff", border: "1px solid rgba(255,255,255,.3)" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--gold)"; e.currentTarget.style.color = "var(--gold)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,.3)"; e.currentTarget.style.color = "#fff"; }}
                onClick={() => { go("contact"); window.scrollTo(0, 0); }}>
                Get in Touch
              </button>
            </div>
          </div>

          {/* Scroll cue */}
          <div className="hs" style={{ position: "absolute", bottom: -10, right: 60, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, animationDelay: "1.6s" }}>
            <span style={{ fontSize: 9, letterSpacing: ".2em", color: "#444", textTransform: "uppercase" }}>Scroll</span>
            <div style={{ width: 1, height: 52, background: "linear-gradient(to bottom, var(--gold), transparent)" }} />
          </div>
        </div>
      </section>

      {/* ── STATS BAR ───────────────────────────── */}
      <section style={{ background: "var(--void)", borderTop: "1px solid rgba(200,168,122,.12)", padding: "52px 60px" }} className="hpad">
        <div style={{ maxWidth: 1440, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 32 }} className="r2col">
          {STATS.map((s, i) => (
            <div key={s.l} className="rv" style={{ textAlign: "center", transitionDelay: `${i * .1}s` }}>
              <div className="fd" style={{ fontSize: 56, fontWeight: 300, color: "#fff", lineHeight: 1 }}>{s.n}</div>
              <div style={{ fontSize: 9.5, letterSpacing: ".2em", color: "var(--ash)", marginTop: 8, textTransform: "uppercase" }}>{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURED PROJECTS ───────────────────── */}
      <section style={{ padding: "120px 60px", background: "var(--stone)" }} className="hpad">
        <div style={{ maxWidth: 1440, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 60, flexWrap: "wrap", gap: 24 }}>
            <div className="rv">
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 14 }}>
                <div className="gl" /><span style={{ fontSize: 9.5, letterSpacing: ".26em", color: "var(--ash)", textTransform: "uppercase" }}>Selected Works</span>
              </div>
              <h2 className="fd" style={{ fontSize: "clamp(40px,6vw,72px)", fontWeight: 400, lineHeight: .92, letterSpacing: "-.01em", color: "var(--void)" }}>
                Featured<br /><em>Projects</em>
              </h2>
            </div>
            <span className="rv" style={{ fontSize: 11, letterSpacing: ".16em", textTransform: "uppercase", color: "var(--ash)", cursor: "pointer", borderBottom: "1px solid var(--mist)", paddingBottom: 4, transition: "color .3s, border-color .3s" }}
              onClick={() => { go("gallery"); window.scrollTo(0, 0); }}
              onMouseEnter={e => { e.currentTarget.style.color = "var(--gold)"; e.currentTarget.style.borderColor = "var(--gold)"; }}
              onMouseLeave={e => { e.currentTarget.style.color = "var(--ash)"; e.currentTarget.style.borderColor = "var(--mist)"; }}>
              All Projects →
            </span>
          </div>

          {/* 3-column masonry-style grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 3 }} className="r2col">
            {PROJECTS.slice(0, 3).map((p, i) => (
              <div key={p.id} className="pc rv" style={{ position: "relative", overflow: "hidden", cursor: "pointer", aspectRatio: i === 0 ? "3/4" : "4/5", transitionDelay: `${i * .13}s` }}
                onClick={() => { go("gallery"); window.scrollTo(0, 0); }}>
                <img className="pi" src={p.cover} alt={p.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <div className="po" style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 28 }}>
                  <p style={{ fontSize: 9, letterSpacing: ".2em", color: "var(--gold)", textTransform: "uppercase", marginBottom: 7 }}>{p.category} · {p.location}</p>
                  <h3 className="fd" style={{ fontSize: 28, fontWeight: 400, color: "#fff", letterSpacing: "-.01em", lineHeight: 1.05, marginBottom: 5 }}>{p.title}</h3>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 12 }}>
                    <div style={{ width: 22, height: 1, background: "var(--gold)" }} />
                    <span style={{ fontSize: 9, letterSpacing: ".15em", color: "var(--gold)", textTransform: "uppercase" }}>View Project</span>
                  </div>
                </div>
                {/* Soft always-visible year tag */}
                <div style={{ position: "absolute", top: 18, left: 18, fontSize: 9, letterSpacing: ".15em", color: "rgba(255,255,255,.55)", textTransform: "uppercase", background: "rgba(8,8,10,.4)", padding: "4px 10px" }}>{p.year}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PHILOSOPHY BAND ─────────────────────── */}
      <section style={{ background: "var(--void)", padding: "110px 60px" }} className="hpad">
        <div style={{ maxWidth: 1440, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }} className="r2col">
          <div className="rvl">
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
              <div className="gl" /><span style={{ fontSize: 9.5, letterSpacing: ".26em", color: "var(--gold)", textTransform: "uppercase" }}>Our Philosophy</span>
            </div>
            <h2 className="fd" style={{ fontSize: "clamp(34px,4.5vw,58px)", fontWeight: 300, color: "#fff", lineHeight: 1.06, letterSpacing: "-.01em", marginBottom: 28 }}>
              Architecture is<br />not decoration.<br /><em>It is decision.</em>
            </h2>
            <p style={{ fontSize: 15, lineHeight: 1.9, color: "#777", maxWidth: 440, marginBottom: 36 }}>
              Every project at ATOM begins with a single question: what does this place truly need? We listen to land, climate, culture, and client before we ever put pencil to paper.
            </p>
            <button className="bo" style={{ padding: "14px 32px", fontSize: 11, color: "var(--gold)", border: "1px solid rgba(200,168,122,.4)" }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(200,168,122,.1)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
              onClick={() => { go("about"); window.scrollTo(0, 0); }}>
              About the Studio →
            </button>
          </div>
          <div className="rvr" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
            {QUAD.map((src, i) => (
              <img key={i} src={src} alt="" style={{ width: "100%", height: i % 2 === 0 ? 270 : 185, objectFit: "cover", display: "block", filter: "grayscale(18%)" }} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA CLOSE ───────────────────────────── */}
      <section style={{ background: "var(--stone)", padding: "130px 60px", textAlign: "center" }} className="hpad">
        <div className="rv" style={{ maxWidth: 680, margin: "0 auto" }}>
          <p style={{ fontSize: 9.5, letterSpacing: ".3em", color: "var(--gold)", textTransform: "uppercase", marginBottom: 24 }}>Start a Project</p>
          <h2 className="fd" style={{ fontSize: "clamp(42px,7vw,88px)", fontWeight: 300, color: "var(--void)", lineHeight: .92, letterSpacing: "-.02em", marginBottom: 36 }}>
            Let's build<br /><em>something</em><br />remarkable.
          </h2>
          <button className="bg" style={{ padding: "17px 52px", fontSize: 11, borderRadius: 0, fontWeight: 500 }} onClick={() => { go("contact"); window.scrollTo(0, 0); }}>
            Begin a Conversation
          </button>
        </div>
      </section>
    </>
  );
}

/* ══════════════════════════════════════════
   PAGE — ABOUT
══════════════════════════════════════════ */

function AboutPage() {
  useReveal();

  const VALS = [
    { n: "01", t: "Material Honesty",     d: "We believe every surface should reveal its nature — concrete is concrete, timber is timber. Authenticity in material is authenticity in architecture." },
    { n: "02", t: "Climate Intelligence", d: "Our buildings work with sun, wind, and rain, not against them. Passive strategies precede mechanical ones in every project we undertake." },
    { n: "03", t: "Cultural Rootedness",  d: "Great architecture speaks of its place. We study local vernacular traditions and weave their intelligence into contemporary expression." },
    { n: "04", t: "Spatial Generosity",   d: "Space is not measured in square feet but in experience. A well-designed room of 200 sq ft can feel more generous than a careless 1,000." },
  ];

  return (
    <>
      {/* Header */}
      <section style={{ background: "var(--void)", minHeight: "62vh", display: "flex", alignItems: "flex-end", position: "relative", overflow: "hidden", paddingTop: 70 }}>
        <img src="https://images.unsplash.com/photo-1494145904049-0dca59b4bbad?auto=format&fit=crop&w=1800&q=80" alt=""
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: .22 }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(8,8,10,1) 0%, rgba(8,8,10,.25) 100%)" }} />
        <div style={{ position: "relative", padding: "0 60px 80px", maxWidth: 1440, width: "100%", margin: "0 auto" }} className="hpad">
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 18 }}>
            <div className="gl" /><span style={{ fontSize: 9.5, letterSpacing: ".3em", color: "var(--gold)", textTransform: "uppercase" }}>About the Studio</span>
          </div>
          <h1 className="fd" style={{ fontSize: "clamp(54px,10vw,128px)", fontWeight: 300, color: "#fff", lineHeight: .88, letterSpacing: "-.02em" }}>
            Who<br />We Are
          </h1>
        </div>
      </section>

      {/* Overview */}
      <section style={{ background: "var(--stone)", padding: "100px 60px" }} className="hpad">
        <div style={{ maxWidth: 1440, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1.25fr", gap: 96, alignItems: "start" }} className="r2col">
          <div className="rvl imgcol">
            <img src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=80" alt="Studio"
              style={{ width: "100%", height: 560, objectFit: "cover", display: "block" }} />
          </div>
          <div className="rvr">
            <h2 className="fd" style={{ fontSize: "clamp(32px,3.5vw,52px)", fontWeight: 400, lineHeight: 1.07, color: "var(--void)", marginBottom: 28 }}>
              Founded on the belief that architecture can change how people feel, think, and live.
            </h2>
            <p style={{ fontSize: 15, lineHeight: 1.9, color: "var(--ash)", marginBottom: 20 }}>
              ATOM ARCHITECTS was established in Kochi in 2006 by three architects who shared a conviction: that good design is not a luxury, but a necessity. In 18 years, the studio has grown into a 45-person practice spanning architecture, interiors, and urban design across India.
            </p>
            <p style={{ fontSize: 15, lineHeight: 1.9, color: "var(--ash)", marginBottom: 44 }}>
              The name ATOM carries our philosophy: the smallest, most fundamental unit, wielded with precision, can compose an entire universe. We think at that scale — from the hinge of a door to the relationship between a building and its city.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28, borderTop: "1px solid var(--marble)", paddingTop: 36 }}>
              {[["Founded","2006, Kochi"],["Team Size","45 Architects"],["Services","Architecture · Interior · Urban"],["Recognition","34 National & International Awards"]].map(([k,v]) => (
                <div key={k}>
                  <p style={{ fontSize: 9, letterSpacing: ".22em", color: "var(--gold)", textTransform: "uppercase", marginBottom: 7 }}>{k}</p>
                  <p style={{ fontSize: 14, color: "var(--void)", fontWeight: 500, lineHeight: 1.5 }}>{v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section style={{ background: "var(--void)", padding: "100px 60px" }} className="hpad">
        <div style={{ maxWidth: 1440, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80 }} className="r2col">
          {[
            { tag: "Our Mission", t: "Design that serves", d: "To practise architecture that elevates the human experience — through buildings that are beautiful, purposeful, climatically intelligent, and rooted in the culture of their place." },
            { tag: "Our Vision",  t: "A built world worth living in", d: "To contribute to an India where every building, from the humblest home to the grandest institution, is designed with care, precision, and genuine respect for people and planet." },
          ].map((item, i) => (
            <div key={i} className="rv" style={{ transitionDelay: `${i * .15}s` }}>
              <p style={{ fontSize: 9.5, letterSpacing: ".26em", color: "var(--gold)", textTransform: "uppercase", marginBottom: 20 }}>{item.tag}</p>
              <h3 className="fd" style={{ fontSize: "clamp(28px,3vw,40px)", fontWeight: 400, color: "#fff", marginBottom: 22, fontStyle: "italic", lineHeight: 1.1 }}>{item.t}</h3>
              <p style={{ fontSize: 15, lineHeight: 1.9, color: "#777" }}>{item.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section style={{ background: "var(--stone)", padding: "100px 60px" }} className="hpad">
        <div style={{ maxWidth: 1440, margin: "0 auto" }}>
          <div className="rv" style={{ marginBottom: 60 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 14 }}>
              <div className="gl" /><span style={{ fontSize: 9.5, letterSpacing: ".26em", color: "var(--ash)", textTransform: "uppercase" }}>Design Principles</span>
            </div>
            <h2 className="fd" style={{ fontSize: "clamp(36px,5vw,62px)", fontWeight: 400, lineHeight: .92, color: "var(--void)" }}>What guides us</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 3 }} className="r2col">
            {VALS.map((v, i) => (
              <div key={v.n} className="rv" style={{ background: i % 2 === 0 ? "#fff" : "var(--marble)", padding: "46px 32px", transitionDelay: `${i * .1}s` }}>
                <div className="fd" style={{ fontSize: 72, fontWeight: 300, color: "var(--marble)", lineHeight: 1, marginBottom: 20 }}>{v.n}</div>
                <h3 style={{ fontSize: 17, fontWeight: 500, color: "var(--void)", marginBottom: 14, letterSpacing: "-.01em" }}>{v.t}</h3>
                <p style={{ fontSize: 13.5, lineHeight: 1.8, color: "var(--ash)" }}>{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* ══════════════════════════════════════════
   PAGE — FOUNDERS
══════════════════════════════════════════ */

function FoundersPage() {
  useReveal();

  return (
    <>
      {/* Header */}
      <section style={{ background: "var(--void)", paddingTop: 70, minHeight: "50vh", display: "flex", alignItems: "flex-end", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "var(--void)" }} />
        <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "42%", opacity: .12 }}>
          <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80" alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div style={{ position: "relative", padding: "0 60px 80px", maxWidth: 1440, width: "100%", margin: "0 auto" }} className="hpad">
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 18 }}>
            <div className="gl" /><span style={{ fontSize: 9.5, letterSpacing: ".3em", color: "var(--gold)", textTransform: "uppercase" }}>The Minds Behind ATOM</span>
          </div>
          <h1 className="fd" style={{ fontSize: "clamp(54px,10vw,128px)", fontWeight: 300, color: "#fff", lineHeight: .88, letterSpacing: "-.02em" }}>
            Our<br />Founders
          </h1>
        </div>
      </section>

      {/* Founder profiles */}
      <section style={{ background: "var(--stone)", padding: "100px 60px" }} className="hpad">
        <div style={{ maxWidth: 1440, margin: "0 auto", display: "flex", flexDirection: "column", gap: 120 }}>
          {FOUNDERS.map((f, i) => {
            const left = i % 2 === 0;
            return (
              <div key={f.id} className="rv" style={{ display: "grid", gridTemplateColumns: "400px 1fr", gap: 80, alignItems: "start", direction: left ? "ltr" : "rtl" }}>
                {/* Image block */}
                <div style={{ position: "relative", direction: "ltr" }}>
                  <img src={f.img} alt={f.name} style={{ width: "100%", height: 560, objectFit: "cover", objectPosition: "top", display: "block" }} />
                  <div style={{ position: "absolute", [left ? "bottom" : "top"]: -18, [left ? "left" : "right"]: -18, width: 72, height: 72, border: "2px solid var(--gold)", zIndex: -1 }} />
                </div>

                {/* Text block */}
                <div style={{ paddingTop: 16, direction: "ltr" }}>
                  <div className="fd" style={{ fontSize: 80, fontWeight: 300, color: "var(--marble)", lineHeight: 1, marginBottom: 4 }}>{String(f.id).padStart(2, "0")}</div>
                  <h2 className="fd" style={{ fontSize: "clamp(34px,3.5vw,48px)", fontWeight: 400, color: "var(--void)", lineHeight: 1, letterSpacing: "-.01em", marginBottom: 8 }}>{f.name}</h2>
                  <p style={{ fontSize: 10, letterSpacing: ".16em", color: "var(--gold)", textTransform: "uppercase", marginBottom: 32 }}>{f.role}</p>
                  <p style={{ fontSize: 15, lineHeight: 1.9, color: "var(--ash)", maxWidth: 500, marginBottom: 40 }}>{f.bio}</p>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24, borderTop: "1px solid var(--marble)", paddingTop: 32 }}>
                    {[["Experience", f.exp], ["Education", f.edu], ["Speciality", f.spec]].map(([k, v]) => (
                      <div key={k}>
                        <p style={{ fontSize: 9, letterSpacing: ".22em", color: "var(--gold)", textTransform: "uppercase", marginBottom: 8 }}>{k}</p>
                        <p style={{ fontSize: 13, color: "var(--void)", fontWeight: 500, lineHeight: 1.5 }}>{v}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Team strip */}
      <section style={{ background: "var(--void)", padding: "88px 60px", textAlign: "center" }} className="hpad">
        <div className="rv" style={{ maxWidth: 580, margin: "0 auto" }}>
          <p style={{ fontSize: 9.5, letterSpacing: ".26em", color: "var(--gold)", textTransform: "uppercase", marginBottom: 20 }}>The Full Team</p>
          <h2 className="fd" style={{ fontSize: "clamp(34px,5vw,52px)", fontWeight: 400, color: "#fff", marginBottom: 20, lineHeight: 1.05 }}>45 architects, one vision.</h2>
          <p style={{ fontSize: 14, lineHeight: 1.85, color: "#777" }}>
            Behind our founders, ATOM is made up of architects, designers, technical specialists, and researchers who bring extraordinary dedication to every project.
          </p>
        </div>
      </section>
    </>
  );
}

/* ══════════════════════════════════════════
   PAGE — GALLERY
══════════════════════════════════════════ */

function GalleryPage() {
  useReveal();
  const [filter, setFilter]   = useState("All");
  const [modal,  setModal]    = useState(null);
  const [imgIdx, setImgIdx]   = useState(0);

  const CATS = ["All", "Residential", "Commercial", "Interior"];
  const shown = filter === "All" ? PROJECTS : PROJECTS.filter(p => p.category === filter);

  const open = (p)  => { setModal(p); setImgIdx(0); document.body.style.overflow = "hidden"; };
  const close = ()  => { setModal(null); document.body.style.overflow = ""; };

  return (
    <>
      {/* Header */}
      <section style={{ background: "var(--void)", paddingTop: 70, minHeight: "46vh", display: "flex", alignItems: "flex-end" }}>
        <div style={{ padding: "0 60px 80px", maxWidth: 1440, width: "100%", margin: "0 auto" }} className="hpad">
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 18 }}>
            <div className="gl" /><span style={{ fontSize: 9.5, letterSpacing: ".3em", color: "var(--gold)", textTransform: "uppercase" }}>Portfolio</span>
          </div>
          <h1 className="fd" style={{ fontSize: "clamp(54px,10vw,128px)", fontWeight: 300, color: "#fff", lineHeight: .88, letterSpacing: "-.02em" }}>
            Projects &amp;<br />Gallery
          </h1>
        </div>
      </section>

      {/* Filters */}
      <section style={{ background: "var(--stone)", padding: "36px 60px 0", borderBottom: "1px solid var(--marble)" }} className="hpad">
        <div style={{ maxWidth: 1440, margin: "0 auto", display: "flex", gap: 4, flexWrap: "wrap" }}>
          {CATS.map(cat => {
            const count = cat === "All" ? PROJECTS.length : PROJECTS.filter(p => p.category === cat).length;
            return (
              <button key={cat} onClick={() => setFilter(cat)}
                className={`fb bo${filter === cat ? " act" : ""}`}
                style={{ padding: "10px 22px", fontSize: 10.5, letterSpacing: ".15em", textTransform: "uppercase", fontWeight: 500, border: "1px solid var(--marble)", color: "var(--ash)", borderRadius: 0, marginBottom: 16 }}>
                {cat} <span style={{ opacity: .55, fontSize: 9.5 }}>({count})</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Grid */}
      <section style={{ background: "var(--stone)", padding: "4px 60px 100px" }} className="hpad">
        <div style={{ maxWidth: 1440, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 3, marginTop: 4 }} className="r2col">
          {shown.map((p, i) => (
            <div key={p.id} className={`pc rv`} style={{ position: "relative", overflow: "hidden", cursor: "pointer", aspectRatio: "4/3", transitionDelay: `${(i % 3) * .1}s` }} onClick={() => open(p)}>
              <img className="pi" src={p.cover} alt={p.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              <div className="po" style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 28 }}>
                <p style={{ fontSize: 9, letterSpacing: ".2em", color: "var(--gold)", textTransform: "uppercase", marginBottom: 7 }}>{p.category} · {p.year}</p>
                <h3 className="fd" style={{ fontSize: 26, fontWeight: 400, color: "#fff", marginBottom: 5, lineHeight: 1.05 }}>{p.title}</h3>
                <p style={{ fontSize: 12, color: "rgba(255,255,255,.55)" }}>{p.location}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 14 }}>
                  <div style={{ width: 22, height: 1, background: "var(--gold)" }} />
                  <span style={{ fontSize: 9, letterSpacing: ".15em", color: "var(--gold)", textTransform: "uppercase" }}>View Details</span>
                </div>
              </div>
              <div style={{ position: "absolute", top: 14, right: 14, background: "rgba(8,8,10,.55)", padding: "4px 10px", fontSize: 9, letterSpacing: ".12em", color: "rgba(255,255,255,.7)", textTransform: "uppercase" }}>{p.area}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PROJECT MODAL ── */}
      {modal && (
        <div className="mbg" style={{ position: "fixed", inset: 0, zIndex: 400, overflowY: "auto", display: "flex", justifyContent: "center", alignItems: "flex-start", padding: "32px 20px" }}
          onClick={e => { if (e.target === e.currentTarget) close(); }}>
          <div className="mp" style={{ background: "var(--cloud)", maxWidth: 1060, width: "100%", position: "relative" }}>
            {/* Close */}
            <button onClick={close} style={{ position: "absolute", top: 16, right: 16, zIndex: 10, background: "rgba(8,8,10,.8)", border: "none", color: "#fff", width: 44, height: 44, fontSize: 22, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Outfit'" }}>×</button>

            {/* Main image */}
            <div style={{ aspectRatio: "16/9", overflow: "hidden", position: "relative" }}>
              <img src={modal.imgs[imgIdx]} alt={modal.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              {/* Prev / Next */}
              {modal.imgs.length > 1 && (
                <>
                  <button onClick={e => { e.stopPropagation(); setImgIdx(i => (i - 1 + modal.imgs.length) % modal.imgs.length); }}
                    style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", background: "rgba(8,8,10,.6)", border: "none", color: "#fff", width: 40, height: 40, cursor: "pointer", fontSize: 20, fontFamily: "'Outfit'" }}>‹</button>
                  <button onClick={e => { e.stopPropagation(); setImgIdx(i => (i + 1) % modal.imgs.length); }}
                    style={{ position: "absolute", right: 16, top: "50%", transform: "translateY(-50%)", background: "rgba(8,8,10,.6)", border: "none", color: "#fff", width: 40, height: 40, cursor: "pointer", fontSize: 20, fontFamily: "'Outfit'" }}>›</button>
                </>
              )}
            </div>

            {/* Thumbs */}
            <div style={{ display: "flex", gap: 3, padding: "3px 0" }}>
              {modal.imgs.map((img, i) => (
                <img key={i} src={img} alt="" onClick={() => setImgIdx(i)}
                  style={{ flex: 1, height: 72, objectFit: "cover", cursor: "pointer", opacity: imgIdx === i ? 1 : .45, outline: imgIdx === i ? "2px solid var(--gold)" : "none", outlineOffset: "-2px", transition: "opacity .3s" }} />
              ))}
            </div>

            {/* Info */}
            <div className="modal-inner" style={{ padding: "40px 48px 52px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 20, marginBottom: 28 }}>
                <div>
                  <p style={{ fontSize: 9.5, letterSpacing: ".22em", color: "var(--gold)", textTransform: "uppercase", marginBottom: 10 }}>{modal.category}</p>
                  <h2 className="fd" style={{ fontSize: "clamp(32px,4vw,48px)", fontWeight: 400, color: "var(--void)", lineHeight: 1, letterSpacing: "-.01em" }}>{modal.title}</h2>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                  {[["Location", modal.location], ["Year", modal.year], ["Area", modal.area]].map(([k, v]) => (
                    <div key={k}>
                      <p style={{ fontSize: 8.5, letterSpacing: ".2em", color: "var(--ash)", textTransform: "uppercase", marginBottom: 4 }}>{k}</p>
                      <p style={{ fontSize: 14, fontWeight: 500, color: "var(--void)" }}>{v}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ width: 44, height: 1.5, background: "var(--gold)", marginBottom: 24 }} />
              <p style={{ fontSize: 15, lineHeight: 1.9, color: "var(--ash)" }}>{modal.long}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* ══════════════════════════════════════════
   PAGE — CONTACT
══════════════════════════════════════════ */

function ContactPage() {
  useReveal();
  const [form, setForm] = useState({ name: "", email: "", type: "", message: "" });
  const [sent, setSent] = useState(false);

  const submit = () => {
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
  };

  const INFO = [
    { label: "Studio",  lines: ["12 Lakeview Complex, Marine Drive", "Kochi, Kerala 682 001"] },
    { label: "Phone",   lines: ["+91 484 256 7890", "+91 98 4600 1234"] },
    { label: "Email",   lines: ["hello@atomarchitects.in", "projects@atomarchitects.in"] },
    { label: "Hours",   lines: ["Mon – Fri: 9 AM – 7 PM", "Saturday: 10 AM – 4 PM"] },
  ];

  return (
    <>
      {/* Header */}
      <section style={{ background: "var(--void)", paddingTop: 70, minHeight: "46vh", display: "flex", alignItems: "flex-end", position: "relative", overflow: "hidden" }}>
        <img src="https://images.unsplash.com/photo-1505409859467-3a796fd5798e?auto=format&fit=crop&w=1400&q=80" alt=""
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: .15 }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(8,8,10,1) 0%, rgba(8,8,10,.3) 100%)" }} />
        <div style={{ position: "relative", padding: "0 60px 80px", maxWidth: 1440, width: "100%", margin: "0 auto" }} className="hpad">
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 18 }}>
            <div className="gl" /><span style={{ fontSize: 9.5, letterSpacing: ".3em", color: "var(--gold)", textTransform: "uppercase" }}>Get in Touch</span>
          </div>
          <h1 className="fd" style={{ fontSize: "clamp(54px,10vw,120px)", fontWeight: 300, color: "#fff", lineHeight: .88, letterSpacing: "-.02em" }}>
            Let's Talk<br /><em>Architecture.</em>
          </h1>
        </div>
      </section>

      {/* Main */}
      <section style={{ background: "var(--stone)", padding: "100px 60px" }} className="hpad">
        <div style={{ maxWidth: 1440, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 96, alignItems: "start" }} className="r2col">
          {/* Contact info */}
          <div className="rvl">
            <h2 className="fd" style={{ fontSize: "clamp(30px,3vw,44px)", fontWeight: 400, color: "var(--void)", marginBottom: 12, lineHeight: 1.1 }}>
              <em>Visit our studio</em><br />or reach us online.
            </h2>
            <p style={{ fontSize: 14, lineHeight: 1.85, color: "var(--ash)", marginBottom: 52, maxWidth: 360 }}>
              We welcome conversations about upcoming projects, collaborations, and ideas. Drop us a message or come see us in Kochi.
            </p>
            {INFO.map(item => (
              <div key={item.label} style={{ marginBottom: 32, paddingBottom: 32, borderBottom: "1px solid var(--marble)" }}>
                <p style={{ fontSize: 8.5, letterSpacing: ".22em", color: "var(--gold)", textTransform: "uppercase", marginBottom: 10 }}>{item.label}</p>
                {item.lines.map((l, i) => <p key={i} style={{ fontSize: 14, color: "var(--void)", lineHeight: 1.7, fontWeight: i === 0 ? 500 : 400 }}>{l}</p>)}
              </div>
            ))}
            <div>
              <p style={{ fontSize: 8.5, letterSpacing: ".22em", color: "var(--gold)", textTransform: "uppercase", marginBottom: 16 }}>Follow ATOM</p>
              <div style={{ display: "flex", gap: 8 }}>
                {["IG", "LI", "BE", "PI"].map(s => (
                  <div key={s} style={{ width: 42, height: 42, border: "1px solid var(--mist)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, letterSpacing: ".1em", color: "var(--ash)", cursor: "pointer", fontWeight: 500, transition: "all .3s" }}
                    onMouseEnter={e => { e.currentTarget.style.background = "var(--void)"; e.currentTarget.style.color = "var(--gold)"; e.currentTarget.style.borderColor = "var(--void)"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = ""; e.currentTarget.style.color = "var(--ash)"; e.currentTarget.style.borderColor = "var(--mist)"; }}>{s}</div>
                ))}
              </div>
            </div>
          </div>

          {/* Form column */}
          <div className="rvr">
            {sent ? (
              <div style={{ textAlign: "center", padding: "80px 40px", background: "#fff", border: "1px solid var(--marble)" }}>
                <div style={{ width: 58, height: 58, borderRadius: "50%", background: "var(--gold)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px", fontSize: 22, color: "#fff", fontWeight: 600 }}>✓</div>
                <h3 className="fd" style={{ fontSize: 34, fontWeight: 400, color: "var(--void)", marginBottom: 14 }}>Message Sent</h3>
                <p style={{ fontSize: 14, color: "var(--ash)", lineHeight: 1.8 }}>Thank you for reaching out. Our team will respond within 24 hours.</p>
                <button style={{ marginTop: 32, padding: "12px 32px", fontSize: 11, letterSpacing: ".15em", textTransform: "uppercase", fontWeight: 500, border: "1px solid var(--void)", background: "transparent", color: "var(--void)", cursor: "pointer", fontFamily: "'Outfit'", borderRadius: 0 }}
                  onClick={() => { setSent(false); setForm({ name: "", email: "", type: "", message: "" }); }}>
                  Send Another
                </button>
              </div>
            ) : (
              <div style={{ background: "#fff", padding: "52px 48px", border: "1px solid var(--marble)" }}>
                <h3 style={{ fontSize: 16, fontWeight: 500, color: "var(--void)", letterSpacing: "-.01em", marginBottom: 40 }}>Send us a message</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 28px" }}>
                  {[["Full Name *","text","name","Your name"],["Email *","email","email","your@email.com"]].map(([label,type,key,ph]) => (
                    <div key={key} style={{ marginBottom: 32 }}>
                      <label style={{ fontSize: 9, letterSpacing: ".2em", color: "var(--ash)", textTransform: "uppercase", display: "block", marginBottom: 4 }}>{label}</label>
                      <input className="ff" type={type} placeholder={ph} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} />
                    </div>
                  ))}
                </div>
                <div style={{ marginBottom: 32 }}>
                  <label style={{ fontSize: 9, letterSpacing: ".2em", color: "var(--ash)", textTransform: "uppercase", display: "block", marginBottom: 4 }}>Project Type</label>
                  <select className="ff" value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
                    <option value="">Select enquiry type</option>
                    {["Residential Design","Commercial Project","Interior Design","Urban Planning","General Enquiry"].map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
                <div style={{ marginBottom: 40 }}>
                  <label style={{ fontSize: 9, letterSpacing: ".2em", color: "var(--ash)", textTransform: "uppercase", display: "block", marginBottom: 4 }}>Your Message *</label>
                  <textarea className="ff" placeholder="Tell us about your project, timeline, and vision..." rows={5} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} style={{ resize: "vertical" }} />
                </div>
                <button className="bg" style={{ width: "100%", padding: 17, fontSize: 11, borderRadius: 0, fontWeight: 500 }} onClick={submit}>
                  Send Message →
                </button>
              </div>
            )}

            {/* Map embed */}
            <div style={{ marginTop: 3, overflow: "hidden" }}>
              <iframe
                title="ATOM Architects — Kochi"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62869.60168613012!2d76.24193755!3d9.93170895!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0873a0e5bf1813%3A0x3f25fff5e2ad5c9a!2sMarine%20Drive%2C%20Ernakulam%2C%20Kerala!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%" height="260"
                style={{ border: 0, display: "block", filter: "grayscale(80%) contrast(1.05) brightness(.9)" }}
                allowFullScreen loading="lazy" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ══════════════════════════════════════════
   ROOT APP
══════════════════════════════════════════ */

export default function App() {
  const [page, setPage] = useState("home");

  const go = (p) => {
    setPage(p);
    // scroll to top after React re-renders
    setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 10);
  };

  const Page = () => {
    switch (page) {
      case "home":     return <HomePage     go={go} />;
      case "about":    return <AboutPage    />;
      case "founders": return <FoundersPage />;
      case "gallery":  return <GalleryPage  />;
      case "contact":  return <ContactPage  />;
      default:         return <HomePage     go={go} />;
    }
  };

  return (
    <>
      <GlobalStyles />
      <Navbar page={page} go={go} />
      <main><Page /></main>
      <Footer go={go} />
    </>
  );
}

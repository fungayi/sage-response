import { useState } from "react";

const NAVY = "#0F1A2E";
const TEAL = "#0D7377";
const TL = "#0fa4a9";
const SG = "#00C853";
const SL = "#64748B";
const DB = "#131f35";
const FB = "#0a2020";

const stats = [
  { s: "89%", l: "of M&D finance leaders want to drive innovation in financial processes", f: "FK delivers this — automated month-end, real-time dashboards, and process optimisation across 5 live sites" },
  { s: "82%", l: "wish they could close the books more quickly", f: "FK cut month-end close from 10 days to 3 at a multi-site FMCG manufacturer — documented, repeatable" },
  { s: "86%", l: "want better tools for AP automation and financial reporting", f: "FK built operations intelligence dashboards with real-time revenue tracking, customer analytics, and manufacturing KPIs" },
  { s: "Only 6%", l: "of M&D CFOs use AI-powered finance tools daily", f: "FK bridges this gap — not by selling AI, but by making the ERP you already own actually work" },
  { s: "35%", l: "blame internal resistance to change as the top barrier", f: "FK's dual CFO + developer background means speaking both languages — finance trusts the numbers, IT trusts the architecture" },
  { s: "94%", l: "feel they could do more to impact business growth", f: "FK's Health Check identifies exactly where your ERP is holding you back and delivers a prioritised action plan" },
];

const Hdr = () => (
  <div style={{ background: "#0a1220", padding: "14px 28px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `3px solid ${TEAL}` }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <span style={{ color: TEAL, fontWeight: 800, fontSize: 12, letterSpacing: 2.5 }}>FK CONSULTING</span>
      <span style={{ color: SL, fontSize: 10 }}>|</span>
      <span style={{ color: "#94a3b8", fontSize: 10 }}>Response to Sage Forge Ahead Report</span>
    </div>
  </div>
);

const Ftr = ({ c: cur, t }) => (
  <div style={{ background: "#0a1220", padding: "12px 28px", borderTop: `2px solid ${TEAL}`, display: "flex", justifyContent: "space-between", alignItems: "center", position: "absolute", bottom: 0, left: 0, right: 0 }}>
    <span style={{ color: SL, fontSize: 9 }}>fkconsulting.tech</span>
    <div style={{ display: "flex", gap: 8 }}>
      {Array.from({ length: t }).map((_, i) => (
        <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: i === cur ? TEAL : "#2a3a52" }} />
      ))}
    </div>
    <span style={{ color: SL, fontSize: 9 }}>fungayi@fkconsulting.tech</span>
  </div>
);

const Box = ({ children, cur, t }) => (
  <div style={{ width: 540, height: 675, background: NAVY, position: "relative", fontFamily: "'Segoe UI',system-ui,sans-serif", overflow: "hidden", borderRadius: 4, boxShadow: "0 4px 30px rgba(0,0,0,.3)" }}>
    <Hdr />
    <div style={{ padding: "0 28px" }}>{children}</div>
    <Ftr c={cur} t={t} />
  </div>
);

const S1 = () => (
  <div style={{ paddingTop: 50 }}>
    <div style={{ color: "#fff", fontSize: 30, fontWeight: 800, lineHeight: 1.15 }}>Sage Says It.</div>
    <div style={{ color: TEAL, fontSize: 30, fontWeight: 800, lineHeight: 1.15, marginTop: 4 }}>FK Delivers It.</div>
    <div style={{ color: SL, fontSize: 13, marginTop: 28, lineHeight: 1.6 }}>Every data point from Sage's "Forge Ahead" report<br />mapped to real FK Consulting delivery.</div>
    <div style={{ width: 60, height: 3, background: TEAL, marginTop: 24 }} />
    <div style={{ background: DB, borderRadius: 8, padding: "16px 20px", marginTop: 28 }}>
      <div style={{ color: "#94a3b8", fontSize: 10, lineHeight: 1.7 }}>Source: Sage & Financial Times — 2025 CFO Growth Code<br />600 senior finance leaders · M&D sector · 20–499 employees</div>
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 32 }}>
      <div style={{ width: 44, height: 44, borderRadius: "50%", background: TEAL, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 15, flexShrink: 0 }}>FK</div>
      <div>
        <div style={{ color: "#fff", fontWeight: 700, fontSize: 13 }}>Fungayi Kuyayama</div>
        <div style={{ color: TL, fontSize: 10 }}>Sage X3 Certified Developer · Former CFO · 20+ Years ERP</div>
      </div>
    </div>
  </div>
);

const StatSlide = ({ d, i }) => (
  <div style={{ paddingTop: 24 }}>
    <div style={{ color: "#2a3a52", fontSize: 10, fontWeight: 700, textAlign: "right" }}>{i + 1} of 6</div>
    <div style={{ background: DB, borderRadius: 10, padding: "20px 22px", marginTop: 8 }}>
      <div style={{ color: SG, fontSize: 9, fontWeight: 700, letterSpacing: 1.5, marginBottom: 10 }}>SAGE RESEARCH</div>
      <div style={{ color: "#fff", fontSize: 48, fontWeight: 800, lineHeight: 1, marginBottom: 8 }}>{d.s}</div>
      <div style={{ color: "#94a3b8", fontSize: 14, lineHeight: 1.5 }}>{d.l}</div>
    </div>
    <div style={{ textAlign: "center", margin: "10px 0" }}>
      <div style={{ width: 0, height: 0, borderLeft: "10px solid transparent", borderRight: "10px solid transparent", borderTop: `14px solid ${TEAL}`, display: "inline-block" }} />
    </div>
    <div style={{ background: FB, borderRadius: 10, padding: "20px 22px", borderLeft: `4px solid ${TEAL}` }}>
      <div style={{ color: TEAL, fontSize: 9, fontWeight: 700, letterSpacing: 1.5, marginBottom: 10 }}>FK CONSULTING REALITY</div>
      <div style={{ color: "#fff", fontSize: 15, lineHeight: 1.65 }}>{d.f}</div>
    </div>
  </div>
);

const CTA = () => (
  <div style={{ paddingTop: 40, textAlign: "center" }}>
    <div style={{ color: "#fff", fontSize: 24, fontWeight: 800 }}>The difference?</div>
    <div style={{ color: TEAL, fontSize: 18, fontWeight: 700, marginTop: 16, lineHeight: 1.5 }}>FK Consulting has done this work.<br />Documented. Repeatable. Measurable.</div>
    <div style={{ width: 60, height: 3, background: TEAL, margin: "24px auto" }} />
    <div style={{ background: DB, borderRadius: 10, padding: "20px 24px", border: `2px solid ${TEAL}`, marginTop: 20, textAlign: "center" }}>
      <div style={{ color: TEAL, fontWeight: 700, fontSize: 14, marginBottom: 14 }}>Sage X3 Operations Health Check</div>
      <div style={{ color: "#94a3b8", fontSize: 12, lineHeight: 1.8 }}>1–2 day on-site assessment<br />Top 5 bottlenecks identified & quantified<br />Prioritised action plan by effort & impact<br />Most clients see 40–60% faster close</div>
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 28, justifyContent: "center" }}>
      <div style={{ width: 40, height: 40, borderRadius: "50%", background: TEAL, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 14 }}>FK</div>
      <div style={{ textAlign: "left" }}>
        <div style={{ color: "#fff", fontWeight: 700, fontSize: 13 }}>fungayi@fkconsulting.tech</div>
        <div style={{ color: TL, fontSize: 11 }}>fkconsulting.tech</div>
      </div>
    </div>
  </div>
);

export default function Carousel() {
  const [cur, setCur] = useState(0);
  const tot = 8;
  const slides = [<S1 key="t" />, ...stats.map((d, i) => <StatSlide key={i} d={d} i={i} />), <CTA key="c" />];

  return (
    <div style={{ background: "#1a1a2e", minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", padding: "32px 16px", fontFamily: "'Segoe UI',system-ui,sans-serif" }}>
      <div style={{ color: TEAL, fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", marginBottom: 6 }}>LinkedIn Carousel Preview</div>
      <div style={{ color: "#94a3b8", fontSize: 12, marginBottom: 24 }}>Screenshot each slide. {tot} slides total. Right-click the slide area to save.</div>
      <Box cur={cur} t={tot}>{slides[cur]}</Box>
      <div style={{ display: "flex", gap: 12, marginTop: 24, alignItems: "center" }}>
        <button onClick={() => setCur(Math.max(0, cur - 1))} disabled={cur === 0} style={{ background: cur === 0 ? "#2a3a52" : TEAL, color: "#fff", border: "none", padding: "8px 20px", borderRadius: 6, cursor: cur === 0 ? "default" : "pointer", fontWeight: 600, fontSize: 13, opacity: cur === 0 ? .4 : 1 }}>{"\u2190"} Prev</button>
        <span style={{ color: "#94a3b8", fontSize: 13, fontWeight: 600, minWidth: 60, textAlign: "center" }}>{cur + 1} / {tot}</span>
        <button onClick={() => setCur(Math.min(tot - 1, cur + 1))} disabled={cur === tot - 1} style={{ background: cur === tot - 1 ? "#2a3a52" : TEAL, color: "#fff", border: "none", padding: "8px 20px", borderRadius: 6, cursor: cur === tot - 1 ? "default" : "pointer", fontWeight: 600, fontSize: 13, opacity: cur === tot - 1 ? .4 : 1 }}>Next {"\u2192"}</button>
      </div>
      <div style={{ color: "#94a3b8", fontSize: 11, marginTop: 20, textAlign: "center", maxWidth: 420, lineHeight: 1.6 }}>
        <strong style={{ color: TEAL }}>To post:</strong> Screenshot each slide {"\u2192"} combine into a single PDF {"\u2192"} upload as LinkedIn document post. Carousels get 3-5x more reach than text posts.
      </div>
    </div>
  );
}
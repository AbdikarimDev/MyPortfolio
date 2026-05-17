/**
 * ABDIKARIM — DARK COMPILE PORTFOLIO
 * Sidewave-inspired: full-viewport scroll-snap · cinematic loader
 * Dark #080808 · Magenta #FF006E · Lime #C8FF00 · Off-white #F0EBE0
 *
 * Drop-in replacement for your Portfolio.jsx
 * Keep all your existing imports for assets at the top.
 *
 * Required packages (same as before):
 *   @react-three/fiber  @react-three/drei  three
 *   framer-motion  phosphor-react  react-hot-toast
 *   react-photo-view  lenis  @emailjs/browser
 */

import React, {
  useState, useEffect, useRef, useCallback, Suspense,
} from "react";
// import emailjs from "@emailjs/browser";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, PerspectiveCamera } from "@react-three/drei";
import { motion, useInView, AnimatePresence } from "framer-motion";
import * as THREE from "three";
import {
  EnvelopeSimple, GlobeHemisphereEast,
  LinkedinLogo, GithubLogo, TwitterLogo,
  ArrowUpRight, ArrowRight, ArrowDown,
  Code, Wrench, Rocket,
} from "phosphor-react";
import toast, { Toaster } from "react-hot-toast";
import { PhotoProvider, PhotoView } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";

// ─── Assets — keep your existing imports ────────────────────────────────────
import image      from "./assets/aaa.png";
import system     from "./assets/system.png";
import system2    from "./assets/system2.png";
import system3    from "./assets/system3.png";
import whiteSpace from "./assets/whiteSpace.png";
import todoImage  from "./assets/todolist.png";
import loginImg   from "./assets/login.png";
import viewImg    from "./assets/view.png";
import addImg     from "./assets/add.png";
import nameImg    from "./assets/name.jpg";
import getImg     from "./assets/get.jpg";
import dashImg    from "./assets/dash.jpg";
import logoImg    from "./assets/logo.jpg";
import moshify    from "./assets/moshify.png";
import abdikarim  from "./assets/Me.png";
import RepairShop from "./assets/RepairShop.png";

// ─── Design Tokens ────────────────────────────────────────────────────────────
const BASE   = "#080808";
const MAG    = "#FF006E";
const LIME   = "#C8FF00";
const WHITE  = "#F0EBE0";
const MUTED  = "#5A5550";
const PANEL  = "#111111";
const BORDER = "rgba(240,235,224,0.08)";

// ─── Data ─────────────────────────────────────────────────────────────────────
const SKILLS_FRONT  = ["React", "Vue 3", "TypeScript", "JavaScript", "HTML / CSS", "React Native"];
const SKILLS_STYLE  = ["Tailwind CSS", "Figma"];
const SKILLS_BACK   = ["Firebase", "Laravel"];
const SKILLS_TOOLS  = ["Git / GitHub", "Vite", "Postman", "Pinia"];

const FEATURED = [
  {
    id: 1, num: "01", title: "Client Dashboard",
    sub: "Metrics & Contributions Manager",
    desc: "Full CRUD dashboard for tracking user contributions with real-time Firebase sync. Metrics overview, filterable history, and secure authentication.",
    tags: ["React","Firebase","Tailwind CSS","JavaScript"],
    shots: [system2, system, system3],
    accent: MAG,
  },
  {
    id: 2, num: "02", title: "DailyTrack",
    sub: "Expense & Inventory System",
    desc: "Business tool for tracking daily expenses and inventory in real time. Full CRUD with filters, edit/delete, live cost totals, dark mode, and responsive design.",
    tags: ["React","Firebase","Tailwind CSS","JavaScript"],
    shots: [loginImg, addImg, viewImg],
    accent: LIME,
  },
  {
    id: 3, num: "03", title: "FreshBowl",
    sub: "Mobile App — React Native",
    desc: "End-to-end mobile UI for a food ordering app — onboarding, browsing, checkout, and order tracking. Designed for clarity and conversion.",
    tags: ["React Native","TypeScript","Tailwind CSS","Figma"],
    shots: [logoImg, nameImg, getImg, dashImg],
    accent: WHITE,
  },
];

const PUBLIC_PROJECTS = [
  { id:4, num:"04", title:"NovaPOS",   sub:"Point of Sale System",   tags:["Vue 3","Firebase","Tailwind CSS"], img:RepairShop, link:"https://calculation-proj.vercel.app/" },
  { id:5, num:"05", title:"TaskFlow",  sub:"Real-Time Task Manager",  tags:["Vue 3","Pinia","Firebase"],        img:todoImage,  link:"https://pinia-todo-list-three.vercel.app/" },
  { id:6, num:"06", title:"Moshify",   sub:"SaaS Landing Page",       tags:["HTML","CSS","Tailwind CSS"],       img:moshify,    link:"https://moshify-tau.vercel.app/" },
  { id:7, num:"07", title:"Whitepace", sub:"SaaS Landing Page UI",    tags:["HTML","CSS","Tailwind CSS"],       img:whiteSpace, link:"https://whitespace12.vercel.app/" },
];

const PROCESS_STEPS = [
  {
    num: "01", label: "THINK",
    title: "Research & Strategy",
    desc: "Every project starts with understanding — the user, the problem, the goal. I map out the architecture and UI flow before writing a single line of code.",
    tags: ["Figma", "User Flow", "Wireframe"],
    icon: "💡",
  },
  {
    num: "02", label: "BUILD",
    title: "Design & Develop",
    desc: "Component-first development. Clean, typed code. I build fast with React or Vue, wire up the backend, and make sure everything is responsive by default.",
    tags: ["React", "TypeScript", "Firebase"],
    icon: "⚡",
  },
  {
    num: "03", label: "SHIP",
    title: "Test & Deploy",
    desc: "Performance audit, cross-browser check, then deploy. I use Vercel for instant CI/CD. The product goes live fast and stays reliable.",
    tags: ["Vercel", "Git", "Testing"],
    icon: "🚀",
  },
];

// ─── Global Styles ─────────────────────────────────────────────────────────────
const GlobalStyles = () => {
  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Space+Mono:ital,wght@0,400;0,700;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap";
    link.rel  = "stylesheet";
    document.head.appendChild(link);

    const s = document.createElement("style");
    s.textContent = `
      *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
      html { scroll-behavior:smooth; }
      body {
        background:${BASE}; color:${WHITE};
        font-family:'DM Sans',sans-serif;
        cursor:none; overflow-x:hidden;
      }
      ::-webkit-scrollbar { width:2px; }
      ::-webkit-scrollbar-track { background:${BASE}; }
      ::-webkit-scrollbar-thumb { background:${MAG}; }
      ::selection { background:${MAG}; color:#fff; }

      .bb   { font-family:'Bebas Neue',sans-serif; }
      .mono { font-family:'Space Mono',monospace; }

      /* ── Cursor ── */
      #cur-ring {
        width:32px; height:32px;
        border:1.5px solid ${MAG};
        border-radius:0;
        position:fixed; pointer-events:none; z-index:99999;
        transform:translate(-50%,-50%);
        transition:width .2s,height .2s,border-color .2s,background .2s,border-radius .2s;
        mix-blend-mode:screen;
      }
      #cur-dot {
        width:4px; height:4px; background:${MAG};
        border-radius:50%;
        position:fixed; pointer-events:none; z-index:99999;
        transform:translate(-50%,-50%);
      }
      #cur-ring.hov {
        width:56px; height:56px;
        border-color:${LIME};
        background:rgba(200,255,0,0.04);
      }

      /* ── Noise overlay ── */
      #noise {
        position:fixed; inset:0; pointer-events:none; z-index:9998; opacity:0.18;
        background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E");
      }

      /* ── Loader ── */
      #loader {
        position:fixed; inset:0; background:${BASE}; z-index:100000;
        display:flex; flex-direction:column;
        align-items:center; justify-content:center;
        transition:clip-path 1.2s cubic-bezier(.77,0,.18,1);
        clip-path:inset(0 0 0 0);
      }
      #loader.done { clip-path:inset(0 0 100% 0); pointer-events:none; }

      /* ── Left compile rail ── */
      #left-rail {
        position:fixed; left:0; top:0; bottom:0; width:48px;
        background:${BASE}; border-right:1px solid ${BORDER};
        display:flex; align-items:center; justify-content:center;
        z-index:900; overflow:hidden;
      }
      #rail-label {
        writing-mode:vertical-rl; transform:rotate(180deg);
        font-family:'Space Mono',monospace;
        font-size:9px; letter-spacing:.22em; text-transform:uppercase;
        color:${MAG}; transition:opacity .4s;
        display:flex; align-items:center; gap:14px;
      }
      #rail-label::before {
        content:''; display:block; width:1px; height:32px; background:${MAG};
      }

      /* ── Top progress bar ── */
      #prog {
        position:fixed; top:0; left:48px; right:0; height:2px;
        background:${MAG}; z-index:2000; width:0%;
        transition:width .1s linear;
        box-shadow:0 0 12px ${MAG};
      }

      /* ── Dot nav ── */
      #dot-nav {
        position:fixed; right:24px; top:50%; transform:translateY(-50%);
        z-index:1000; display:flex; flex-direction:column; gap:12px; align-items:flex-end;
      }
      .dot-wrap { display:flex; align-items:center; gap:8px; }
      .dot-label {
        font-family:'Space Mono',monospace; font-size:8px;
        letter-spacing:.14em; text-transform:uppercase;
        color:${MUTED}; opacity:0; transition:opacity .3s;
        pointer-events:none;
      }
      .dot-wrap:hover .dot-label, .dot-wrap.active .dot-label { opacity:1; }
      .dot-wrap.active .dot-label { color:${MAG}; }
      .dot {
        width:5px; height:5px;
        border:1.5px solid ${MUTED};
        background:transparent; cursor:none;
        transition:all .3s;
      }
      .dot-wrap.active .dot {
        background:${MAG}; border-color:${MAG};
        height:18px;
        box-shadow:0 0 8px ${MAG};
      }

      /* ── Nav ── */
      #nav {
        position:fixed; top:0; left:48px; right:0; z-index:1000;
        display:flex; align-items:center; justify-content:space-between;
        padding:20px 48px;
        border-bottom:1px solid ${BORDER};
        background:${BASE};
      }

      /* ── Section base ── */
      .section {
        min-height:100vh;
        padding:100px 7vw 80px 80px;
        position:relative; overflow:hidden;
        display:flex; flex-direction:column; justify-content:center;
      }
      .section-dark  { background:${BASE}; }
      .section-panel { background:${PANEL}; }
      .section-light { background:#F0EBE0; color:${BASE}; }

      /* ── Section divider ticker ── */
      .ticker-bar {
        background:${MAG}; padding:14px 0;
        overflow:hidden; white-space:nowrap; width:100%;
      }
      .ticker-bar.lime { background:${LIME}; }
      .ticker-inner { display:inline-flex; animation:ticker 22s linear infinite; }
      @keyframes ticker { from{transform:translateX(0)} to{transform:translateX(-50%)} }
      .ticker-item {
        font-family:'Space Mono',monospace;
        font-size:11px; letter-spacing:.18em; text-transform:uppercase;
        color:#000; padding:0 32px;
      }

      /* ── Ghost section number ── */
      .ghost-num {
        position:absolute; right:5vw; top:60px;
        font-family:'Bebas Neue',sans-serif;
        font-size:clamp(160px,22vw,300px); line-height:1;
        color:transparent;
        -webkit-text-stroke:1px rgba(240,235,224,0.04);
        user-select:none; pointer-events:none;
      }
      .section-light .ghost-num {
        -webkit-text-stroke:1px rgba(8,8,8,0.06);
      }

      /* ── Section label ── */
      .sec-label {
        font-family:'Space Mono',monospace;
        font-size:9px; letter-spacing:.24em; text-transform:uppercase;
        color:${MAG}; display:flex; align-items:center; gap:12px;
        margin-bottom:24px;
      }
      .sec-label::before {
        content:''; display:inline-block; width:28px; height:1px; background:${MAG};
      }
      .section-light .sec-label { color:${BASE}; }
      .section-light .sec-label::before { background:${BASE}; }

      /* ── Glitch ── */
      @keyframes glitch1 {
        0%,94%,100%{clip-path:inset(0 0 100% 0);transform:translateX(0)}
        95%{clip-path:inset(20% 0 50% 0);transform:translateX(-6px)}
        97%{clip-path:inset(60% 0 10% 0);transform:translateX(6px)}
        99%{clip-path:inset(40% 0 30% 0);transform:translateX(-3px)}
      }
      .glitch { position:relative; display:inline-block; }
      .glitch::before,.glitch::after {
        content:attr(data-text); position:absolute; top:0; left:0;
        font-family:'Bebas Neue',sans-serif; font-size:inherit;
        line-height:inherit; pointer-events:none;
      }
      .glitch::before { color:${MAG}; animation:glitch1 7s infinite 1s; }
      .glitch::after  { color:${LIME}; animation:glitch1 7s infinite 2.1s; }

      /* ── Skill chip ── */
      .chip {
        border:1px solid ${BORDER};
        padding:10px 18px;
        font-family:'Space Mono',monospace; font-size:10px;
        letter-spacing:.1em; text-transform:uppercase; color:${MUTED};
        background:transparent; position:relative; overflow:hidden;
        cursor:none; transition:color .25s, border-color .25s;
        display:inline-flex; align-items:center; gap:10px;
      }
      .chip::before {
        content:''; position:absolute; inset:0;
        background:${MAG};
        transform:scaleX(0); transform-origin:left;
        transition:transform .28s cubic-bezier(.77,0,.18,1);
      }
      .chip:hover { color:#fff; border-color:${MAG}; }
      .chip:hover::before { transform:scaleX(1); }
      .chip span { position:relative; z-index:1; }
      .chip.lime::before { background:${LIME}; }
      .chip.lime:hover { color:${BASE}; border-color:${LIME}; }

      /* ── Project card ── */
      .pcard {
        border:1px solid ${BORDER};
        background:${PANEL};
        transition:border-color .3s, transform .3s;
        position:relative;
      }
      .pcard:hover {
        border-color:${MAG};
        transform:translate(-4px,-4px);
      }
      .pcard::after {
        content:''; position:absolute;
        inset:4px -4px -4px 4px;
        border:1px solid transparent;
        transition:border-color .3s;
        z-index:-1;
      }
      .pcard:hover::after { border-color:${MAG}; }

      /* ── Form ── */
      .ffield {
        position:relative;
        border-bottom:1px solid ${BORDER};
        transition:border-color .3s;
        margin-bottom:20px;
      }
      .ffield:focus-within { border-color:${MAG}; }
      .ffield input, .ffield textarea {
        width:100%; background:transparent; border:none; outline:none;
        padding:28px 0 10px; font-size:14px; color:${WHITE};
        font-family:'DM Sans',sans-serif;
      }
      .ffield label {
        position:absolute; top:16px; left:0;
        font-family:'Space Mono',monospace; font-size:9px;
        letter-spacing:.18em; text-transform:uppercase; color:${MUTED};
        pointer-events:none; transition:all .2s;
      }
      .ffield input:focus~label,
      .ffield input:not(:placeholder-shown)~label,
      .ffield textarea:focus~label,
      .ffield textarea:not(:placeholder-shown)~label {
        top:4px; font-size:8px; color:${MAG};
      }

      /* ── Buttons ── */
      .btn-mag {
        display:inline-flex; align-items:center; gap:10px;
        padding:16px 40px; background:${MAG}; color:#fff;
        border:none; cursor:none;
        font-family:'Bebas Neue',sans-serif; font-size:22px; letter-spacing:.12em;
        transition:background .2s, box-shadow .2s, letter-spacing .2s;
      }
      .btn-mag:hover {
        background:#e0005f; letter-spacing:.18em;
        box-shadow:0 0 24px rgba(255,0,110,.4);
      }
      .btn-outline {
        display:inline-flex; align-items:center; gap:10px;
        padding:16px 40px; background:transparent; color:${WHITE};
        border:1px solid ${BORDER}; cursor:none;
        font-family:'Bebas Neue',sans-serif; font-size:22px; letter-spacing:.12em;
        transition:border-color .2s, color .2s, background .2s;
      }
      .btn-outline:hover { border-color:${LIME}; color:${LIME}; background:rgba(200,255,0,.04); }

      /* ── Status pulse ── */
      @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.4;transform:scale(.85)} }
      .pulse { animation:pulse 2s ease-in-out infinite; }

      /* ── Scroll hint ── */
      @keyframes bounceY { 0%,100%{transform:translateX(-50%) translateY(0)} 50%{transform:translateX(-50%) translateY(10px)} }
      .scroll-hint { animation:bounceY 2s ease-in-out infinite; }

      /* ── Clip reveal ── */
      .clip-reveal { clip-path:inset(0 100% 0 0); }
      .clip-reveal.in { clip-path:inset(0 0% 0 0); transition:clip-path .9s cubic-bezier(.77,0,.18,1); }

      /* ── Stat callout ── */
      .stat-row {
        display:flex; align-items:baseline; gap:20px;
        padding:32px 0; border-bottom:1px solid ${BORDER};
      }
      .stat-num {
        font-family:'Bebas Neue',sans-serif;
        font-size:clamp(80px,12vw,160px);
        line-height:.85; color:transparent;
        -webkit-text-stroke:1.5px ${MAG};
        flex-shrink:0;
      }
      .stat-label {
        font-family:'Space Mono',monospace; font-size:10px;
        letter-spacing:.2em; text-transform:uppercase; color:${MUTED};
        max-width:200px; line-height:1.7;
      }

      /* ── Process card ── */
      .process-card {
        border:1px solid ${BORDER}; padding:40px 36px;
        position:relative; overflow:hidden;
        transition:border-color .3s;
      }
      .process-card::before {
        content:''; position:absolute; top:0; left:0;
        width:4px; height:0; background:${MAG};
        transition:height .4s cubic-bezier(.77,0,.18,1);
      }
      .process-card:hover { border-color:${MAG}; }
      .process-card:hover::before { height:100%; }

      /* ── Open to work badge ── */
      .otw-badge {
        display:inline-flex; align-items:center; gap:8px;
        border:1px solid ${BORDER}; padding:8px 16px;
        font-family:'Space Mono',monospace; font-size:9px;
        letter-spacing:.16em; text-transform:uppercase;
        color:${MUTED};
      }

      /* ── Horizontal featured project ── */
      .feat-project {
        display:grid; grid-template-columns:55% 45%;
        border-top:1px solid ${BORDER};
        min-height:460px;
      }
      .feat-project:last-child { border-bottom:1px solid ${BORDER}; }

      @media (max-width:768px) {
        .section { padding:100px 24px 80px 24px; }
        #left-rail { display:none; }
        #prog { left:0; }
        .feat-project { grid-template-columns:1fr; }
        #nav { left:0; padding:20px 24px; }
        #dot-nav { display:none; }
      }
    `;
    document.head.appendChild(s);
    return () => { document.head.removeChild(s); };
  }, []);
  return null;
};

// ─── Cursor ───────────────────────────────────────────────────────────────────
const Cursor = () => {
  const ring = useRef(null);
  const dot  = useRef(null);
  const m    = useRef({ x:0, y:0 });
  const r    = useRef({ x:0, y:0 });
  const raf  = useRef(null);

  useEffect(() => {
    const mv = e => {
      m.current = { x:e.clientX, y:e.clientY };
      if (dot.current) {
        dot.current.style.left = e.clientX + "px";
        dot.current.style.top  = e.clientY + "px";
      }
    };
    window.addEventListener("mousemove", mv);
    const tick = () => {
      r.current.x += (m.current.x - r.current.x) * 0.1;
      r.current.y += (m.current.y - r.current.y) * 0.1;
      if (ring.current) {
        ring.current.style.left = r.current.x + "px";
        ring.current.style.top  = r.current.y + "px";
      }
      raf.current = requestAnimationFrame(tick);
    };
    tick();
    const on  = e => { if (ring.current && e.target.closest("a,button,.chip,.pcard,.process-card")) ring.current.classList.add("hov"); };
    const off = () => { if (ring.current) ring.current.classList.remove("hov"); };
    document.addEventListener("mouseover", on);
    document.addEventListener("mouseout",  off);
    return () => {
      window.removeEventListener("mousemove", mv);
      cancelAnimationFrame(raf.current);
      document.removeEventListener("mouseover", on);
      document.removeEventListener("mouseout",  off);
    };
  }, []);
  return (
    <>
      <div id="cur-ring" ref={ring} />
      <div id="cur-dot"  ref={dot}  />
    </>
  );
};

// ─── Loader ───────────────────────────────────────────────────────────────────
const Loader = ({ onDone }) => {
  const [progress, setProgress]   = useState(0);
  const [letters,  setLetters]    = useState([]);
  const [leaving,  setLeaving]    = useState(false);
  const name = "ABDIKARIM";

  useEffect(() => {
    // Tick progress
    let p = 0;
    const iv = setInterval(() => {
      p += Math.random() * 4 + 1;
      if (p >= 100) { p = 100; clearInterval(iv); }
      setProgress(Math.floor(p));
      // Reveal letters
      const idx = Math.floor((p / 100) * name.length);
      setLetters(name.split("").slice(0, idx));
    }, 40);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      setTimeout(() => {
        setLeaving(true);
        setTimeout(onDone, 1200);
      }, 400);
    }
  }, [progress]);

  return (
    <div id="loader" className={leaving ? "done" : ""}>
      {/* Name */}
      <div style={{ position:"relative", marginBottom:48 }}>
        <div className="bb" style={{
          fontSize:"clamp(60px,12vw,140px)",
          letterSpacing:".08em", lineHeight:1,
          color:"transparent",
          WebkitTextStroke:`1px rgba(240,235,224,.12)`,
          userSelect:"none",
        }}>
          {name}
        </div>
        <div className="bb" style={{
          position:"absolute", inset:0,
          fontSize:"clamp(60px,12vw,140px)",
          letterSpacing:".08em", lineHeight:1,
          color:WHITE, overflow:"hidden", whiteSpace:"nowrap",
        }}>
          {letters.join("")}
          <span style={{
            display:"inline-block", width:"2px", height:"0.85em",
            background:MAG, verticalAlign:"middle", marginLeft:4,
            animation:"pulse 0.6s ease-in-out infinite",
          }} />
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ width:"clamp(260px,40vw,520px)", position:"relative" }}>
        <div style={{
          height:1, background:"rgba(240,235,224,.1)", width:"100%", marginBottom:14,
        }}>
          <div style={{
            height:"100%", background:MAG, width:`${progress}%`,
            transition:"width .08s linear",
            boxShadow:`0 0 12px ${MAG}`,
          }} />
        </div>
        <div style={{ display:"flex", justifyContent:"space-between" }}>
          <span className="mono" style={{ fontSize:9, color:MUTED, letterSpacing:".2em", textTransform:"uppercase" }}>
            COMPILE
          </span>
          <span className="mono" style={{ fontSize:9, color:MAG, letterSpacing:".1em" }}>
            {progress}%
          </span>
        </div>
      </div>

      {/* Bottom label */}
      <div className="mono" style={{
        position:"absolute", bottom:40,
        fontSize:8, color:MUTED, letterSpacing:".2em", textTransform:"uppercase",
      }}>
        PORTFOLIO_v4.0 // INITIALIZING
      </div>
    </div>
  );
};

// ─── 3-D Scene ────────────────────────────────────────────────────────────────
const C_MAG  = new THREE.Color(MAG);
const C_LIME = new THREE.Color(LIME);
const C_W    = new THREE.Color("#2a2a2a");

const FloatingGeometry = () => {
  const g   = useRef();
  const oA  = useRef();
  const oB  = useRef();
  const ico = useRef();

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (g.current)  g.current.rotation.y  = t * 0.04;
    if (oA.current) { oA.current.rotation.x = t*.06; oA.current.rotation.z = t*.03; }
    if (oB.current) { oB.current.rotation.y = t*.08; oB.current.rotation.x = t*.04; }
    if (ico.current){ ico.current.rotation.y = t*.1; ico.current.rotation.z = t*.05; }
  });

  return (
    <group ref={g}>
      <Float speed={0.5} floatIntensity={0.3}>
        <mesh ref={oA}>
          <octahedronGeometry args={[1.6, 0]} />
          <meshBasicMaterial color={C_W} wireframe transparent opacity={0.3} />
        </mesh>
      </Float>
      <mesh ref={oB}>
        <octahedronGeometry args={[0.9, 0]} />
        <meshBasicMaterial color={C_MAG} wireframe transparent opacity={0.6} />
      </mesh>
      <Float speed={0.4} floatIntensity={0.5}>
        <mesh ref={ico} position={[2.2, 1.8, -0.5]}>
          <icosahedronGeometry args={[0.55, 0]} />
          <meshBasicMaterial color={C_LIME} wireframe transparent opacity={0.5} />
        </mesh>
      </Float>
      {[
        { p:[-2.2,1.8,-1], s:0.42, c:C_MAG  },
        { p:[2.8,-1.8,0.3], s:0.36, c:C_W   },
        { p:[-1.6,-2.4,.2], s:0.28, c:C_LIME},
        { p:[3.2, 0.6,-.4], s:0.22, c:C_MAG },
      ].map(({ p,s,c }, i) => (
        <Float key={i} speed={0.3+i*.08} floatIntensity={0.4}>
          <mesh position={p}>
            <tetrahedronGeometry args={[s, 0]} />
            <meshBasicMaterial color={c} wireframe transparent opacity={0.5} />
          </mesh>
        </Float>
      ))}
      <mesh rotation={[Math.PI/3,0,Math.PI/6]}>
        <torusGeometry args={[3.2, 0.014, 4, 100]} />
        <meshBasicMaterial color={C_MAG} transparent opacity={0.12} />
      </mesh>
      <mesh rotation={[Math.PI/5,Math.PI/4,0]}>
        <torusGeometry args={[4.2, 0.009, 4, 120]} />
        <meshBasicMaterial color={C_LIME} transparent opacity={0.08} />
      </mesh>
    </group>
  );
};

const CamRig = ({ scrollY }) => {
  const { camera } = useThree();
  useFrame(() => {
    const maxS = Math.max(document.body.scrollHeight - window.innerHeight, 1);
    const s    = scrollY.current / maxS;
    const tx   = Math.sin(s * Math.PI * 1.4) * 1.8;
    const ty   = -s * 3.2;
    const tz   = 6 + Math.sin(s * Math.PI) * 1.2;
    camera.position.x += (tx - camera.position.x) * 0.025;
    camera.position.y += (ty - camera.position.y) * 0.025;
    camera.position.z += (tz - camera.position.z) * 0.025;
    camera.lookAt(0, ty * 0.3, 0);
  });
  return null;
};

const Scene = ({ scrollY }) => (
  <div style={{ position:"fixed", inset:0, zIndex:0, pointerEvents:"none" }}>
    <Canvas dpr={[1,1.5]} gl={{ antialias:true, alpha:true }}>
      <PerspectiveCamera makeDefault fov={55} position={[0,0,6]} />
      <ambientLight intensity={0.6} />
      <Suspense fallback={null}>
        <FloatingGeometry />
        <CamRig scrollY={scrollY} />
      </Suspense>
    </Canvas>
  </div>
);

// ─── FadeUp ───────────────────────────────────────────────────────────────────
const FadeUp = ({ children, delay=0, x=0, y=40 }) => {
  const ref    = useRef(null);
  const inView = useInView(ref, { once:true, margin:"-80px" });
  return (
    <motion.div ref={ref}
      initial={{ opacity:0, x, y }}
      animate={inView ? { opacity:1, x:0, y:0 } : {}}
      transition={{ duration:.8, delay, ease:[.22,1,.36,1] }}>
      {children}
    </motion.div>
  );
};

// ─── Ticker ───────────────────────────────────────────────────────────────────
const Ticker = ({ items, lime=false }) => (
  <div className={`ticker-bar${lime?" lime":""}`}>
    <div className="ticker-inner">
      {[...items,...items,...items,...items].map((item,i) => (
        <span key={i} className="ticker-item">
          {item} <span style={{ opacity:.4, margin:"0 8px" }}>✦</span>
        </span>
      ))}
    </div>
  </div>
);

// ─── Nav ──────────────────────────────────────────────────────────────────────
const Nav = ({ active }) => {
  const labels = ["home","about","skills","process","projects","contact"];
  const go = id => document.getElementById(id)?.scrollIntoView({ behavior:"smooth" });
  return (
    <div id="nav">
      <div style={{ display:"flex", alignItems:"center", gap:12 }}>
        <img src={abdikarim} alt="Abdikarim"
          style={{ width:30, height:30, objectFit:"cover", border:`1px solid ${BORDER}` }} />
        <span className="bb" style={{ fontSize:20, letterSpacing:".12em", color:WHITE }}>ABDIKARIM</span>
      </div>

      <nav style={{ display:"flex", gap:32, alignItems:"center" }}>
        {labels.map((l,i) => (
          <button key={l} onClick={() => go(l)} style={{
            background:"none", border:"none", cursor:"none",
            fontFamily:"'Space Mono',monospace", fontSize:9,
            letterSpacing:".2em", textTransform:"uppercase",
            color: active===i ? MAG : MUTED,
            transition:"color .2s", position:"relative", paddingBottom:6,
          }}>
            {l}
            {active===i && (
              <motion.span layoutId="nav-ul" style={{
                position:"absolute", bottom:0, left:0, right:0,
                height:1, background:MAG, display:"block",
                boxShadow:`0 0 8px ${MAG}`,
              }} />
            )}
          </button>
        ))}
      </nav>

      <div className="otw-badge">
        <div className="pulse" style={{ width:6, height:6, background:LIME, borderRadius:"50%" }} />
        <span>Open to Work</span>
      </div>
    </div>
  );
};

// ─── Hero ─────────────────────────────────────────────────────────────────────
const Hero = () => (
  <section id="home" className="section section-dark" style={{ paddingTop:120 }}>
    <div className="ghost-num">00</div>

    <div style={{ maxWidth:1000, position:"relative", zIndex:1 }}>
      <FadeUp delay={0}>
        <div className="sec-label" style={{ marginBottom:32 }}>
          INIT_00 // Frontend Developer
        </div>
      </FadeUp>

      {/* Giant name */}
      <div style={{ lineHeight:.82, marginBottom:8 }}>
        <FadeUp delay={.06}>
          <div className="bb glitch" data-text="ABDI"
            style={{
              fontSize:"clamp(100px,16vw,200px)",
              color:"transparent",
              WebkitTextStroke:`1.5px ${WHITE}`,
              display:"block",
            }}>
            ABDI
          </div>
        </FadeUp>
        <FadeUp delay={.12}>
          <div className="bb" style={{
            fontSize:"clamp(100px,16vw,200px)",
            color:MAG,
            display:"block",
            textShadow:`0 0 80px rgba(255,0,110,.25)`,
          }}>
            KARIM
          </div>
        </FadeUp>
      </div>

      {/* Tagline row */}
      <FadeUp delay={.22}>
        <div style={{
          display:"flex", alignItems:"center", gap:20,
          margin:"36px 0 24px",
        }}>
          <div style={{ width:1, height:60, background:`linear-gradient(to bottom, ${MAG}, transparent)` }} />
          <div>
            <div className="mono" style={{ fontSize:11, color:MUTED, letterSpacing:".2em", textTransform:"uppercase", marginBottom:8 }}>
              Building Digital Products That Matter
            </div>
            <p style={{ fontSize:16, fontWeight:300, color:MUTED, maxWidth:440, lineHeight:1.9 }}>
              Turning ideas into fast, responsive web apps with{" "}
              <span style={{ color:WHITE, fontWeight:500 }}>React, Vue & TypeScript</span>
            </p>
          </div>
        </div>
      </FadeUp>

      {/* CTA */}
      <FadeUp delay={.32}>
        <div style={{ display:"flex", gap:14, flexWrap:"wrap", marginTop:48 }}>
          <button className="btn-mag"
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior:"smooth" })}>
            VIEW WORK <ArrowRight size={16} weight="bold" />
          </button>
          <button className="btn-outline"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior:"smooth" })}>
            GET IN TOUCH
          </button>
        </div>
      </FadeUp>

      {/* Stats strip */}
      <FadeUp delay={.44}>
        <div style={{
          display:"flex", gap:0, marginTop:64,
          border:`1px solid ${BORDER}`, width:"fit-content",
        }}>
          {[
            { n:"10+", l:"Projects" },
            { n:"1+",  l:"Years Exp" },
            { n:"14+", l:"Technologies" },
          ].map((s,i) => (
            <div key={s.l} style={{
              padding:"18px 32px",
              borderRight: i<2 ? `1px solid ${BORDER}` : "none",
              textAlign:"center",
            }}>
              <div className="bb" style={{
                fontSize:36, lineHeight:1, color:i===1?LIME:MAG,
                textShadow:i===1?`0 0 20px ${LIME}44`:`0 0 20px ${MAG}44`,
              }}>{s.n}</div>
              <div className="mono" style={{ fontSize:8, color:MUTED, marginTop:4, letterSpacing:".14em", textTransform:"uppercase" }}>{s.l}</div>
            </div>
          ))}
        </div>
      </FadeUp>
    </div>

    {/* Scroll hint */}
    <div className="scroll-hint" style={{
      position:"absolute", bottom:36, left:"50%",
      display:"flex", flexDirection:"column", alignItems:"center", gap:10,
    }}>
      <span className="mono" style={{ fontSize:8, letterSpacing:".22em", textTransform:"uppercase", color:MUTED }}>
        Scroll
      </span>
      <div style={{ width:1, height:48, background:`linear-gradient(to bottom, ${MUTED}, transparent)` }} />
    </div>
  </section>
);

// ─── Ticker divider 1 ─────────────────────────────────────────────────────────
const Divider1 = () => (
  <Ticker items={["React","Vue 3","TypeScript","JavaScript","React Native","Firebase","Tailwind CSS","Figma","Laravel","Git"]} />
);

// ─── About ────────────────────────────────────────────────────────────────────
const About = () => (
  <section id="about" className="section section-light">
    <div className="ghost-num" style={{ WebkitTextStroke:`1px rgba(8,8,8,0.06)` }}>01</div>

    <div style={{ maxWidth:1100, position:"relative", zIndex:1 }}>
      <FadeUp delay={0}>
        <div className="sec-label" style={{ marginBottom:20 }}>BUILD_01 // About Me</div>
      </FadeUp>

      {/* Big heading */}
      <FadeUp delay={.08}>
        <h2 className="bb" style={{
          fontSize:"clamp(54px,8vw,100px)", lineHeight:.88,
          color:BASE, marginBottom:48,
        }}>
          I BUILD<br />
          <span style={{
            color:"transparent",
            WebkitTextStroke:`1.5px ${BASE}`,
          }}>THINGS</span><br />
          THAT{" "}
          <span style={{ color:MAG }}>WORK.</span>
        </h2>
      </FadeUp>

      {/* Stats as isolated callouts */}
      <div style={{ borderTop:`1px solid rgba(8,8,8,0.12)` }}>
        {[
          { n:"10+",  l:"Projects Shipped",     sub:"Production-grade apps for real clients" },
          { n:"1+",   l:"Year of Experience",    sub:"React, Vue, TypeScript, Firebase" },
          { n:"14+",  l:"Technologies Mastered", sub:"From frontend frameworks to mobile" },
        ].map((stat,i) => (
          <motion.div key={i}
            className="stat-row"
            style={{ borderColor:"rgba(8,8,8,0.12)" }}
            initial={{ opacity:0, x:-40 }}
            whileInView={{ opacity:1, x:0 }}
            viewport={{ once:true }}
            transition={{ delay:i*.12, duration:.7, ease:[.22,1,.36,1] }}
          >
            <div className="stat-num" style={{
              WebkitTextStroke:`1.5px ${MAG}`,
              color:"transparent",
            }}>{stat.n}</div>
            <div>
              <div className="bb" style={{ fontSize:28, color:BASE, letterSpacing:".06em" }}>{stat.l}</div>
              <div className="mono" style={{ fontSize:10, color:"rgba(8,8,8,.45)", marginTop:6, letterSpacing:".1em" }}>{stat.sub}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bio */}
      <FadeUp delay={.3}>
        <div style={{
          display:"grid", gridTemplateColumns:"1fr 1fr", gap:"6vw",
          marginTop:48, alignItems:"start",
        }}>
          <p style={{ fontSize:15, fontWeight:300, color:"rgba(8,8,8,.6)", lineHeight:1.95 }}>
            Frontend Developer with 1+ year building{" "}
            <strong style={{ color:BASE, fontWeight:500 }}>dashboards, landing pages, and mobile UIs</strong>{" "}
            that solve real problems. I care about spacing, performance, and the small interactions
            that make a product feel polished.
          </p>
          <p style={{ fontSize:15, fontWeight:300, color:"rgba(8,8,8,.6)", lineHeight:1.95 }}>
            Stack:{" "}
            <strong style={{ color:BASE, fontWeight:500 }}>React, Vue, TypeScript, Firebase, React Native.</strong>
            {" "}I build fast, ship clean code, and never stop learning what's next.
          </p>
        </div>
      </FadeUp>
    </div>
  </section>
);

// ─── Ticker divider 2 ─────────────────────────────────────────────────────────
const Divider2 = () => (
  <Ticker lime items={["Frontend","Backend","Mobile","Design","Tools","Craft","Build","Ship","Deploy","Frontend"]} />
);

// ─── Skills ───────────────────────────────────────────────────────────────────
const SkillLayer = ({ title, skills, accent, delay }) => (
  <FadeUp delay={delay}>
    <div style={{ marginBottom:40 }}>
      <div className="mono" style={{
        fontSize:9, letterSpacing:".22em", textTransform:"uppercase",
        color: accent, marginBottom:16,
        display:"flex", alignItems:"center", gap:10,
      }}>
        <span style={{ display:"inline-block", width:20, height:1, background:accent }} />
        {title}
      </div>
      <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
        {skills.map((s,i) => (
          <motion.div key={i} className={`chip${accent===LIME?" lime":""}`}
            initial={{ opacity:0, y:16 }}
            whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true }}
            transition={{ delay:i*.05+delay, duration:.5 }}>
            <span>{s}</span>
          </motion.div>
        ))}
      </div>
    </div>
  </FadeUp>
);

const Skills = () => (
  <section id="skills" className="section section-panel">
    <div className="ghost-num">02</div>

    <div style={{ maxWidth:900, position:"relative", zIndex:1 }}>
      <FadeUp delay={0}>
        <div className="sec-label" style={{ marginBottom:20 }}>DEPLOY_02 // Tech Stack</div>
      </FadeUp>
      <FadeUp delay={.08}>
        <h2 className="bb" style={{
          fontSize:"clamp(56px,9vw,120px)", lineHeight:.88, marginBottom:48,
          color:WHITE,
        }}>
          MY <span style={{ color:MAG }}>STACK</span>
          <span style={{ color:"transparent", WebkitTextStroke:`1.5px ${WHITE}` }}>.</span>
        </h2>
      </FadeUp>

      {/* Architecture layers */}
      <div style={{
        border:`1px solid ${BORDER}`, padding:"36px 40px", marginBottom:48,
        background:`rgba(255,255,255,.015)`,
      }}>
        <div className="mono" style={{
          fontSize:9, color:MUTED, letterSpacing:".18em", textTransform:"uppercase", marginBottom:28,
        }}>
          // STACK ARCHITECTURE
        </div>
        <SkillLayer title="Frontend Layer"  skills={SKILLS_FRONT} accent={MAG}    delay={.1} />
        <SkillLayer title="Styling & Design" skills={SKILLS_STYLE} accent={LIME}   delay={.2} />
        <SkillLayer title="Backend & APIs"   skills={SKILLS_BACK}  accent={WHITE}  delay={.3} />
        <SkillLayer title="Tools & Workflow" skills={SKILLS_TOOLS} accent={MUTED}  delay={.4} />
      </div>

      <FadeUp delay={.5}>
        <div style={{ display:"flex", alignItems:"center", gap:20 }}>
          <div style={{ width:3, height:72, background:MAG, boxShadow:`0 0 16px ${MAG}` }} />
          <p style={{ fontSize:14, fontWeight:300, color:MUTED, lineHeight:1.9, maxWidth:480 }}>
            Tools I work with daily to build fast, scalable, production-ready interfaces that actually ship.
          </p>
        </div>
      </FadeUp>
    </div>
  </section>
);

// ─── Ticker divider 3 ─────────────────────────────────────────────────────────
const Divider3 = () => (
  <Ticker items={["Think","Build","Ship","Think","Build","Ship","Think","Build","Ship","Think"]} />
);

// ─── Process ──────────────────────────────────────────────────────────────────
const Process = () => (
  <section id="process" className="section section-dark">
    <div className="ghost-num">03</div>

    <div style={{ maxWidth:1100, position:"relative", zIndex:1 }}>
      <FadeUp delay={0}>
        <div className="sec-label" style={{ marginBottom:20 }}>PROCESS_03 // How I Work</div>
      </FadeUp>
      <FadeUp delay={.08}>
        <h2 className="bb" style={{
          fontSize:"clamp(56px,9vw,120px)", lineHeight:.88, marginBottom:64, color:WHITE,
        }}>
          HOW I{" "}
          <span style={{ color:LIME, textShadow:`0 0 60px ${LIME}44` }}>OPERATE</span>
          <span style={{ color:"transparent", WebkitTextStroke:`1.5px ${WHITE}` }}>.</span>
        </h2>
      </FadeUp>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:2 }}>
        {PROCESS_STEPS.map((step,i) => (
          <motion.div key={i} className="process-card"
            initial={{ opacity:0, y:48 }}
            whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true }}
            transition={{ delay:i*.15, duration:.7, ease:[.22,1,.36,1] }}
          >
            <div className="mono" style={{ fontSize:9, color:MAG, letterSpacing:".2em", marginBottom:20 }}>
              {step.num} — {step.label}
            </div>
            <div className="bb" style={{ fontSize:48, lineHeight:1, color:WHITE, marginBottom:16 }}>
              {step.title}
            </div>
            <div style={{ width:32, height:1, background:MAG, marginBottom:20 }} />
            <p style={{ fontSize:14, fontWeight:300, color:MUTED, lineHeight:1.85, marginBottom:28 }}>
              {step.desc}
            </p>
            <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
              {step.tags.map(t => (
                <span key={t} className="mono" style={{
                  fontSize:8, border:`1px solid ${BORDER}`, padding:"4px 10px",
                  color:MUTED, letterSpacing:".08em",
                }}>{t}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// ─── Ticker divider 4 ─────────────────────────────────────────────────────────
const Divider4 = () => (
  <Ticker lime items={["Client Dashboard","DailyTrack","FreshBowl","NovaPOS","TaskFlow","Moshify","Whitepace","Client Dashboard"]} />
);

// ─── Projects ─────────────────────────────────────────────────────────────────
const Projects = () => (
  <section id="projects" className="section section-panel" style={{ paddingTop:110 }}>
    <div className="ghost-num">04</div>

    <div style={{ position:"relative", zIndex:1, width:"100%" }}>
      <FadeUp delay={0}>
        <div className="sec-label" style={{ marginBottom:20 }}>SHIP_04 // Work</div>
      </FadeUp>
      <FadeUp delay={.08}>
        <h2 className="bb" style={{
          fontSize:"clamp(56px,9vw,120px)", lineHeight:.88, marginBottom:56, color:WHITE,
        }}>
          FEATURED{" "}
          <span style={{ color:MAG, textShadow:`0 0 60px ${MAG}44` }}>PROJECTS</span>
          <span style={{ color:"transparent", WebkitTextStroke:`1.5px ${WHITE}` }}>.</span>
        </h2>
      </FadeUp>

      <PhotoProvider>
        {FEATURED.map((p,idx) => (
          <motion.div key={p.id}
            className="feat-project"
            style={{
              gridTemplateColumns: idx%2===0 ? "55% 45%" : "45% 55%",
            }}
            initial={{ opacity:0, y:48 }}
            whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true }}
            transition={{ delay:.1, duration:.75, ease:[.22,1,.36,1] }}
          >
            {/* Screenshots */}
            <div style={{
              order: idx%2===0 ? 0 : 1,
              display:"grid",
              gridTemplateColumns: p.shots.length >= 2 ? "1fr 1fr" : "1fr",
              borderRight: idx%2===0 ? `1px solid ${BORDER}` : "none",
              borderLeft:  idx%2===1 ? `1px solid ${BORDER}` : "none",
            }}>
              {p.shots.slice(0,4).map((img,j) => (
                <PhotoView key={j} src={img}>
                  <div style={{
                    overflow:"hidden", cursor:"zoom-in",
                    borderRight:  j%2===0 && p.shots.length>1 ? `1px solid ${BORDER}` : "none",
                    borderBottom: j<2 && p.shots.length>2     ? `1px solid ${BORDER}` : "none",
                  }}>
                    <img src={img} alt="" style={{
                      width:"100%", height:220, objectFit:"cover", display:"block",
                      filter:"grayscale(30%) brightness(.85)",
                      transition:"transform .6s, filter .4s",
                    }}
                      onMouseEnter={e => { e.currentTarget.style.transform="scale(1.07)"; e.currentTarget.style.filter="grayscale(0%) brightness(1)"; }}
                      onMouseLeave={e => { e.currentTarget.style.transform="scale(1)";    e.currentTarget.style.filter="grayscale(30%) brightness(.85)"; }}
                    />
                  </div>
                </PhotoView>
              ))}
            </div>

            {/* Text */}
            <div style={{
              padding:"44px 40px",
              display:"flex", flexDirection:"column", gap:14,
              order: idx%2===0 ? 1 : 0,
            }}>
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                <div className="mono" style={{ fontSize:9, color:MUTED, letterSpacing:".14em" }}>{p.num}</div>
                <div style={{
                  background:p.accent===MAG?MAG:p.accent===LIME?LIME:"#222",
                  color: p.accent===LIME ? BASE : WHITE,
                  padding:"3px 12px",
                  fontFamily:"'Space Mono',monospace", fontSize:8, letterSpacing:".1em",
                }}>PRIVATE</div>
              </div>
              <h3 className="bb" style={{ fontSize:56, lineHeight:.88, color:WHITE }}>{p.title}</h3>
              <p className="mono" style={{ fontSize:9, color:p.accent, letterSpacing:".08em" }}>{p.sub}</p>
              <div style={{ width:40, height:1, background:p.accent, boxShadow:`0 0 10px ${p.accent}88` }} />
              <p style={{ fontSize:14, color:MUTED, lineHeight:1.85, fontWeight:300, flex:1 }}>{p.desc}</p>
              <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                {p.tags.map(t => (
                  <span key={t} className="mono" style={{
                    fontSize:8, border:`1px solid ${BORDER}`,
                    padding:"4px 10px", color:MUTED, letterSpacing:".08em",
                  }}>{t}</span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </PhotoProvider>

      {/* Public grid */}
      <FadeUp delay={0} y={0}>
        <div style={{
          display:"flex", alignItems:"center", gap:20, margin:"72px 0 28px",
        }}>
          <h3 className="bb" style={{ fontSize:28, color:MUTED, letterSpacing:".1em", whiteSpace:"nowrap" }}>
            PUBLIC WORK
          </h3>
          <div style={{ flex:1, height:1, background:BORDER }} />
        </div>
      </FadeUp>

      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",
        gap:2,
      }}>
        {PUBLIC_PROJECTS.map((p,i) => (
          <motion.div key={p.id} className="pcard"
            initial={{ opacity:0, y:32 }}
            whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true }}
            transition={{ delay:i*.1, duration:.6, ease:[.22,1,.36,1] }}
            style={{ padding:24, display:"flex", flexDirection:"column", gap:12 }}
          >
            <div style={{ overflow:"hidden" }}>
              <img src={p.img} alt={p.title} style={{
                width:"100%", height:150, objectFit:"cover", display:"block",
                filter:"grayscale(40%) brightness(.7)",
                transition:"transform .5s, filter .4s",
              }}
                onMouseEnter={e => { e.currentTarget.style.transform="scale(1.07)"; e.currentTarget.style.filter="grayscale(0%) brightness(1)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform="scale(1)";    e.currentTarget.style.filter="grayscale(40%) brightness(.7)"; }}
              />
            </div>
            <div className="mono" style={{ fontSize:9, color:MAG, letterSpacing:".12em" }}>{p.num}</div>
            <h4 className="bb" style={{ fontSize:36, color:WHITE, lineHeight:1 }}>{p.title}</h4>
            <p className="mono" style={{ fontSize:8, color:MUTED, letterSpacing:".08em" }}>{p.sub}</p>
            <div style={{ display:"flex", flexWrap:"wrap", gap:4, marginTop:"auto" }}>
              {p.tags.map(t => (
                <span key={t} className="mono" style={{
                  fontSize:7, border:`1px solid ${BORDER}`, padding:"3px 8px", color:MUTED,
                }}>{t}</span>
              ))}
            </div>
            <a href={p.link} target="_blank" rel="noopener noreferrer"
              style={{
                display:"inline-flex", alignItems:"center", gap:8,
                fontFamily:"'Space Mono',monospace", fontSize:9,
                color:WHITE, textDecoration:"none", letterSpacing:".12em",
                textTransform:"uppercase", borderTop:`1px solid ${BORDER}`,
                paddingTop:12, transition:"gap .2s, color .2s",
              }}
              onMouseEnter={e => { e.currentTarget.style.gap="14px"; e.currentTarget.style.color=MAG; }}
              onMouseLeave={e => { e.currentTarget.style.gap="8px";  e.currentTarget.style.color=WHITE; }}
            >
              Live Preview <ArrowUpRight size={12} />
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// ─── Ticker divider 5 ─────────────────────────────────────────────────────────
const Divider5 = () => (
  <Ticker items={["Let's Talk","Get In Touch","Open to Work","Hire Me","Let's Build","Collaborate","Let's Talk"]} />
);

// ─── Contact ──────────────────────────────────────────────────────────────────
const Contact = ({ formRef, sendEmail }) => (
  <section id="contact" className="section section-dark">
    <div className="ghost-num">05</div>

    <div style={{ maxWidth:1100, position:"relative", zIndex:1 }}>
      <FadeUp delay={0}>
        <div className="sec-label" style={{ marginBottom:20 }}>CONNECT_05 // Contact</div>
      </FadeUp>
      <FadeUp delay={.08}>
        <h2 className="bb" style={{
          fontSize:"clamp(60px,10vw,130px)", lineHeight:.85, marginBottom:64, color:WHITE,
        }}>
          LET'S{" "}
          <span style={{ color:MAG, textShadow:`0 0 80px ${MAG}44` }}>WORK</span>
          <br />
          <span style={{ color:"transparent", WebkitTextStroke:`1.5px ${WHITE}` }}>TOGETHER</span>
          <span style={{ color:MAG }}>.</span>
        </h2>
      </FadeUp>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"8vw", maxWidth:1000 }}>
        {/* Info */}
        <div>
          <FadeUp delay={.16}>
            <p style={{ fontSize:15, fontWeight:300, color:MUTED, lineHeight:1.95, marginBottom:48 }}>
              Have a project in mind? I'm always open to interesting projects and collaborations.
              Let's build something great together.
            </p>
          </FadeUp>

          <FadeUp delay={.22}>
            {[
              { icon:<EnvelopeSimple size={16}/>, label:"Email", val:"abdikarim.dev01@gmail.com", href:"mailto:abdikarim.dev01@gmail.com" },
              { icon:<GlobeHemisphereEast size={16}/>, label:"Status", val:"Open to interesting projects" },
            ].map((item,i) => (
              <div key={i} style={{
                display:"flex", alignItems:"center", gap:20,
                padding:"18px 0", borderBottom:`1px solid ${BORDER}`,
              }}>
                <div style={{
                  width:40, height:40, border:`1px solid ${BORDER}`,
                  display:"flex", alignItems:"center", justifyContent:"center",
                  color:MAG, flexShrink:0,
                }}>{item.icon}</div>
                <div>
                  <div className="mono" style={{ fontSize:8, color:MUTED, textTransform:"uppercase", letterSpacing:".16em", marginBottom:4 }}>
                    {item.label}
                  </div>
                  {item.href
                    ? <a href={item.href} style={{
                        fontSize:12, color:WHITE, textDecoration:"none",
                        fontFamily:"'Space Mono',monospace", transition:"color .2s",
                      }}
                        onMouseEnter={e => e.currentTarget.style.color=MAG}
                        onMouseLeave={e => e.currentTarget.style.color=WHITE}
                      >{item.val}</a>
                    : <span style={{ fontSize:12, color:WHITE, fontFamily:"'Space Mono',monospace" }}>{item.val}</span>
                  }
                </div>
              </div>
            ))}
          </FadeUp>

          {/* Socials */}
          <FadeUp delay={.32}>
            <div style={{ display:"flex", gap:0, marginTop:36, border:`1px solid ${BORDER}` }}>
              {[
                { href:"https://www.linkedin.com/in/abdikarim-dev-b6a94b388/", icon:<LinkedinLogo size={18}/>, label:"LinkedIn" },
                { href:"https://github.com/AbdikarimDev/",                      icon:<GithubLogo   size={18}/>, label:"GitHub"   },
                { href:"https://x.com/AbdikarimD31284",                         icon:<TwitterLogo  size={18}/>, label:"Twitter"  },
              ].map((s,i) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  aria-label={s.label}
                  style={{
                    flex:1, display:"flex", alignItems:"center", justifyContent:"center",
                    padding:"20px 0", color:MUTED, textDecoration:"none",
                    borderRight: i<2 ? `1px solid ${BORDER}` : "none",
                    transition:"background .25s, color .25s",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background=MAG; e.currentTarget.style.color="#fff"; }}
                  onMouseLeave={e => { e.currentTarget.style.background="transparent"; e.currentTarget.style.color=MUTED; }}
                >{s.icon}</a>
              ))}
            </div>
          </FadeUp>
        </div>

        {/* Form */}
        <FadeUp delay={.2} x={40} y={0}>
          <form ref={formRef} onSubmit={sendEmail}
            style={{ display:"flex", flexDirection:"column" }}>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"0 20px" }}>
              {[
                { name:"from_name",  label:"Your Name",    type:"text"  },
                { name:"from_email", label:"Email",        type:"email" },
              ].map(f => (
                <div key={f.name} className="ffield">
                  <input type={f.type} name={f.name} placeholder=" " required />
                  <label>{f.label}</label>
                </div>
              ))}
            </div>
            <div className="ffield">
              <input type="text" name="subject" placeholder=" " required />
              <label>Subject</label>
            </div>
            <div className="ffield">
              <textarea name="message" rows={5} placeholder=" " required style={{ resize:"none" }} />
              <label>Message</label>
            </div>
            <button type="submit" className="btn-mag"
              style={{ width:"100%", justifyContent:"center", marginTop:8, fontSize:20 }}>
              SEND MESSAGE →
            </button>
          </form>
        </FadeUp>
      </div>
    </div>
  </section>
);

// ─── Footer ───────────────────────────────────────────────────────────────────
const Footer = () => (
  <footer style={{
    borderTop:`1px solid ${BORDER}`, padding:"20px 7vw 20px 80px",
    display:"flex", alignItems:"center", justifyContent:"space-between",
    background:BASE,
  }}>
    <span className="mono" style={{ fontSize:9, color:MUTED, letterSpacing:".1em" }}>
      © {new Date().getFullYear()} <span style={{ color:MAG }}>Abdikarim</span>. Built with React.
    </span>
    <div style={{ display:"flex", gap:6, alignItems:"center" }}>
      <div className="pulse" style={{ width:5, height:5, background:LIME, borderRadius:"50%", boxShadow:`0 0 8px ${LIME}` }} />
      <span className="mono" style={{ fontSize:9, color:MUTED, letterSpacing:".1em" }}>
        Frontend Developer
      </span>
    </div>
  </footer>
);

// ══════════════════════════════════════════════════════════════════════════════
//  ROOT
// ══════════════════════════════════════════════════════════════════════════════
export default function Portfolio() {
  const [loaded,    setLoaded]    = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const scrollY  = useRef(0);
  const formRef  = useRef();
  const progRef  = useRef(null);

  // Scroll tracking
  useEffect(() => {
    if (!loaded) return;

    const onScroll = () => {
      const scroll = window.scrollY;
      const limit  = document.body.scrollHeight - window.innerHeight;
      scrollY.current = scroll;

      if (progRef.current) {
        progRef.current.style.width = (scroll / Math.max(limit, 1) * 100) + "%";
      }

      const ids = ["home","about","skills","process","projects","contact"];
      let newIdx = 0;
      ids.forEach((id,i) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.5) newIdx = i;
      });
      setActiveIdx(newIdx);
    };

    window.addEventListener("scroll", onScroll, { passive:true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [loaded]);

  // Rail label
  const SECTION_LABELS = ["INIT_00","BUILD_01","DEPLOY_02","PROCESS_03","SHIP_04","CONNECT_05"];

  const sendEmail = e => {
    e.preventDefault();
    emailjs.sendForm(
      "service_xgiqm6j",
      "template_3ooghfz",
      formRef.current,
      "kr4s2Oa78VlQNVqCR"
    )
      .then(()  => { toast.success("Message sent!"); formRef.current.reset(); })
      .catch(() => toast.error("Failed to send."));
  };

  return (
    <>
      <GlobalStyles />
      <Cursor />
      <div id="noise" />

      {/* Cinematic loader */}
      <AnimatePresence>
        {!loaded && <Loader onDone={() => setLoaded(true)} />}
      </AnimatePresence>

      {loaded && (
        <>
          <Scene scrollY={scrollY} />
          <div id="prog" ref={progRef} />

          {/* Left compile rail */}
          <div id="left-rail">
            <div id="rail-label">
              {SECTION_LABELS[activeIdx]}
            </div>
          </div>

          {/* Dot nav */}
          <div id="dot-nav">
            {["home","about","skills","process","projects","contact"].map((id,i) => (
              <div key={id}
                className={`dot-wrap${activeIdx===i?" active":""}`}
                onClick={() => document.getElementById(id)?.scrollIntoView({ behavior:"smooth" })}
                title={id}
              >
                <span className="dot-label">{id}</span>
                <div className="dot" />
              </div>
            ))}
          </div>

          <Nav active={activeIdx} />

          <div style={{ position:"relative", zIndex:10 }}>
            <Hero />
            <Divider1 />
            <About />
            <Divider2 />
            <Skills />
            <Divider3 />
            <Process />
            <Divider4 />
            <Projects />
            <Divider5 />
            <Contact formRef={formRef} sendEmail={sendEmail} />
            <Footer />
          </div>

          <Toaster position="bottom-right" toastOptions={{
            style:{
              background:PANEL, color:WHITE,
              border:`1px solid ${MAG}`,
              fontFamily:"'Space Mono',monospace",
              fontSize:11, borderRadius:0,
              boxShadow:`0 0 20px ${MAG}44`,
            },
          }} />
        </>
      )}
    </>
  );
}
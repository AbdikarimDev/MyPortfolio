/**
 * ABDIKARIM — CINEMATIC 3D PORTFOLIO
 * Video scrubbing · Three.js · Lenis smooth scroll
 * Aesthetic: Deep space · Electric cyan · Brutal type
 */

import React, {
  useState, useEffect, useRef, useCallback, Suspense,
} from "react";
// import emailjs from "@emailjs/browser";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles, Stars, MeshDistortMaterial, PerspectiveCamera } from "@react-three/drei";
import { motion, AnimatePresence, useInView } from "framer-motion";
import * as THREE from "three";
import {
  EnvelopeSimple, GlobeHemisphereEast,
  LinkedinLogo, GithubLogo, TwitterLogo,
  ArrowUpRight, ArrowRight,
} from "phosphor-react";
import toast, { Toaster } from "react-hot-toast";
import { PhotoProvider, PhotoView } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";
import Lenis from "lenis";

// ─── Assets ─────────────────────────────────────────────────────────────────
import bgVideo    from "./assets/background.mp4";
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
import meImg      from "./assets/Me.png";
import RepairShop from "./assets/RepairShop.png";

// ─── Tokens ──────────────────────────────────────────────────────────────────
const C = {
  bg:     "#02020a",
  cyan:   "#00f0ff",
  cyanD:  "#007a85",
  white:  "#f4f0e8",
  muted:  "#3a3a45",
  border: "rgba(0,240,255,0.12)",
};

// ─── Data ────────────────────────────────────────────────────────────────────
const SKILLS = [
  { name: "React",        cat: "Frontend",   pct: 100 },
  { name: "Vue 3",        cat: "Frontend",   pct: 95  },
  { name: "TypeScript",   cat: "Language",   pct: 90  },
  { name: "JavaScript",   cat: "Language",   pct: 95  },
  { name: "React Native", cat: "Mobile",     pct: 85  },
  { name: "Tailwind CSS", cat: "Styling",    pct: 92  },
  { name: "HTML / CSS",   cat: "Foundation", pct: 98  },
  { name: "Figma",        cat: "Design",     pct: 80  },
  { name: "Firebase",     cat: "Backend",    pct: 82  },
  { name: "Laravel",      cat: "Backend",    pct: 70  },
  { name: "Pinia",        cat: "State",      pct: 80  },
  { name: "Git / GitHub", cat: "Tools",      pct: 88  },
  { name: "Vite",         cat: "Build",      pct: 85  },
  { name: "Postman",      cat: "Tools",      pct: 78  },
];

const FEATURED = [
  {
    id: 1, num: "01", title: "CLIENT\nDASHBOARD",
    sub: "Metrics & Contributions Manager",
    desc: "Full CRUD dashboard for tracking user contributions with real-time Firebase sync. Metrics overview, filterable history, and secure authentication.",
    tags: ["React", "Firebase", "Tailwind CSS", "JavaScript"],
    shots: [system2, system, system3],
    year: "2024",
  },
  {
    id: 2, num: "02", title: "DAILY\nTRACK",
    sub: "Expense & Inventory System",
    desc: "Business tool for tracking daily expenses and inventory in real time. Full CRUD, filters, live cost totals, dark mode, and responsive design.",
    tags: ["React", "Firebase", "Tailwind CSS", "JavaScript"],
    shots: [loginImg, addImg, viewImg],
    year: "2024",
  },
  {
    id: 3, num: "03", title: "FRESH\nBOWL",
    sub: "Mobile App — React Native",
    desc: "End-to-end mobile UI for a food ordering app. Onboarding, browsing, checkout, and order tracking — designed for clarity and conversion.",
    tags: ["React Native", "TypeScript", "Tailwind CSS", "Figma"],
    shots: [logoImg, nameImg, getImg, dashImg],
    year: "2024",
  },
];

const PUBLIC = [
  { id: 4, num: "04", title: "NovaPOS",   sub: "Point of Sale System",   tags: ["Vue 3","Firebase","Tailwind"],  img: RepairShop, link: "https://calculation-proj.vercel.app/" },
  { id: 5, num: "05", title: "TaskFlow",  sub: "Real-Time Task Manager",  tags: ["Vue 3","Pinia","Firebase"],    img: todoImage,  link: "https://pinia-todo-list-three.vercel.app/" },
  { id: 6, num: "06", title: "Moshify",   sub: "SaaS Landing Page",       tags: ["HTML","CSS","Tailwind"],      img: moshify,    link: "https://moshify-tau.vercel.app/" },
  { id: 7, num: "07", title: "Whitepace", sub: "SaaS Landing Page UI",    tags: ["HTML","CSS","Tailwind","JS"], img: whiteSpace, link: "https://whitespace12.vercel.app/" },
];

const SECTIONS = ["home","about","skills","projects","contact"];

// ════════════════════════════════════════════════════════════════
// GLOBAL STYLES
// ════════════════════════════════════════════════════════════════
const G = () => {
  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@300;400;500&family=Unbounded:wght@200;300;400;700;900&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);

    const s = document.createElement("style");
    s.textContent = `
      *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
      html { scroll-behavior:auto; }
      body {
        background:${C.bg}; color:${C.white};
        font-family:'Syne',sans-serif;
        cursor:none; overflow-x:hidden;
      }
      ::-webkit-scrollbar { width:1px; }
      ::-webkit-scrollbar-track { background:${C.bg}; }
      ::-webkit-scrollbar-thumb { background:${C.cyan}; }
      ::selection { background:${C.cyan}; color:${C.bg}; }

      .f-display { font-family:'Unbounded',sans-serif; }
      .f-mono    { font-family:'IBM Plex Mono',monospace; }
      .f-syne    { font-family:'Syne',sans-serif; }

      /* ── Cursor: crosshair reticle ── */
      #c-outer {
        width:38px; height:38px;
        border:1px solid ${C.cyan};
        position:fixed; pointer-events:none; z-index:999999;
        transform:translate(-50%,-50%) rotate(0deg);
        animation:reticle-spin 9s linear infinite;
        transition:width .3s, height .3s, border-color .3s;
      }
      #c-outer::before,#c-outer::after {
        content:''; position:absolute; background:${C.cyan};
      }
      #c-outer::before { width:7px;height:1px;top:50%;left:-9px;transform:translateY(-50%); }
      #c-outer::after  { width:7px;height:1px;top:50%;right:-9px;transform:translateY(-50%); }
      #c-inner {
        width:4px;height:4px;background:${C.cyan};border-radius:50%;
        position:fixed;pointer-events:none;z-index:999999;
        transform:translate(-50%,-50%);
        box-shadow:0 0 8px ${C.cyan},0 0 20px ${C.cyan}66;
      }
      #c-vline {
        width:1px;height:7px;background:${C.cyan};
        position:fixed;pointer-events:none;z-index:999999;
        transform:translate(-50%,-50%);
      }
      #c-hline {
        width:7px;height:1px;background:${C.cyan};
        position:fixed;pointer-events:none;z-index:999999;
        transform:translate(-50%,-50%);
      }
      #c-outer.locked {
        width:58px;height:58px;border-color:${C.white};
        animation:none;
        transform:translate(-50%,-50%) rotate(45deg);
      }
      @keyframes reticle-spin {
        from{transform:translate(-50%,-50%) rotate(0deg)}
        to  {transform:translate(-50%,-50%) rotate(360deg)}
      }

      /* ── Video ── */
      #vid-wrap {
        position:fixed;inset:0;z-index:0;overflow:hidden;
      }
      #vid-wrap video {
        position:absolute;inset:0;width:100%;height:100%;
        object-fit:cover;opacity:0.4;
        filter:saturate(0.25) brightness(0.5) contrast(1.3);
      }
      #vid-overlay {
        position:absolute;inset:0;
        background:linear-gradient(to bottom,
          rgba(2,2,10,0.6) 0%,rgba(2,2,10,0.15) 35%,
          rgba(2,2,10,0.15) 65%,rgba(2,2,10,0.8) 100%);
      }
      #vid-scan {
        position:absolute;inset:0;pointer-events:none;opacity:0.05;
        background:repeating-linear-gradient(0deg,transparent,transparent 2px,
          rgba(0,240,255,0.2) 2px,rgba(0,240,255,0.2) 4px);
      }

      /* ── Three canvas ── */
      #three-wrap { position:fixed;inset:0;z-index:1;pointer-events:none; }

      /* ── Noise ── */
      #noise {
        position:fixed;inset:0;pointer-events:none;z-index:9997;opacity:0.14;
        background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E");
      }
      #vig {
        position:fixed;inset:0;pointer-events:none;z-index:2;
        background:radial-gradient(ellipse at 50% 50%,transparent 30%,rgba(2,2,10,0.8) 100%);
      }

      /* ── Content ── */
      #content { position:relative;z-index:10; }

      /* ── Progress ── */
      #prog {
        position:fixed;top:0;left:0;height:1px;
        background:${C.cyan};box-shadow:0 0 10px ${C.cyan};
        z-index:9999;width:0%;transition:width .08s linear;
      }

      /* ── NAV ── */
      #nav {
        position:fixed;top:0;left:0;right:0;z-index:1000;
        display:flex;align-items:center;justify-content:space-between;
        padding:22px 56px;
        border-bottom:1px solid rgba(0,240,255,0.05);
        backdrop-filter:blur(22px);
        background:rgba(2,2,10,0.55);
        transition:padding .3s;
      }
      #nav.scrolled { padding:14px 56px; }

      /* ── Side dots ── */
      #side-left {
        position:fixed;left:20px;top:50%;
        transform:translateY(-50%);
        z-index:1000;display:flex;flex-direction:column;gap:10px;align-items:center;
      }
      .s-dot {
        width:3px;height:3px;border-radius:50%;
        background:${C.muted};cursor:none;
        transition:all .4s;position:relative;
      }
      .s-dot.active {
        background:${C.cyan};height:26px;border-radius:2px;
        box-shadow:0 0 10px ${C.cyan};
      }
      .s-dot-lbl {
        position:absolute;left:14px;top:50%;transform:translateY(-50%);
        font-family:'IBM Plex Mono',monospace;font-size:8px;
        letter-spacing:.18em;text-transform:uppercase;
        color:${C.cyan};white-space:nowrap;opacity:0;transition:opacity .2s;
        pointer-events:none;
      }
      .s-dot.active .s-dot-lbl { opacity:1; }

      /* ── Section ── */
      .sec {
        min-height:100vh;padding:130px 7vw 100px;
        position:relative;display:flex;flex-direction:column;justify-content:center;
      }

      /* ── Eyebrow ── */
      .eyebrow {
        font-family:'IBM Plex Mono',monospace;
        font-size:10px;letter-spacing:.28em;text-transform:uppercase;
        color:${C.cyan};display:flex;align-items:center;gap:14px;
        margin-bottom:28px;
      }
      .eyebrow::before {
        content:'';display:inline-block;
        width:30px;height:1px;background:${C.cyan};
        box-shadow:0 0 8px ${C.cyan};
      }

      /* ── Ghost number ── */
      .ghost {
        position:absolute;right:4vw;bottom:-1vw;
        font-family:'Unbounded',sans-serif;font-weight:900;
        font-size:clamp(120px,20vw,260px);line-height:1;
        color:transparent;-webkit-text-stroke:1px rgba(0,240,255,0.04);
        user-select:none;pointer-events:none;z-index:0;
      }

      /* ── Loader ── */
      #loader {
        position:fixed;inset:0;z-index:100000;
        background:${C.bg};
        display:flex;flex-direction:column;align-items:center;justify-content:center;
        transition:opacity .8s ease,visibility .8s ease;
      }
      #loader.out{opacity:0;visibility:hidden;}

      .radar {
        width:130px;height:130px;border:1px solid rgba(0,240,255,0.18);
        border-radius:50%;position:relative;margin-bottom:48px;
      }
      .radar::before{content:'';position:absolute;inset:14px;border:1px solid rgba(0,240,255,0.1);border-radius:50%;}
      .radar::after {content:'';position:absolute;inset:30px;border:1px solid rgba(0,240,255,0.07);border-radius:50%;}
      .r-sweep {
        position:absolute;top:50%;left:50%;width:50%;height:1px;
        background:linear-gradient(90deg,${C.cyan},transparent);
        transform-origin:0 50%;animation:sweep 2s linear infinite;
        box-shadow:0 0 8px ${C.cyan};
      }
      .r-dot {
        position:absolute;top:50%;left:50%;width:5px;height:5px;
        background:${C.cyan};border-radius:50%;
        transform:translate(-50%,-50%);
        box-shadow:0 0 14px ${C.cyan},0 0 30px ${C.cyan}66;
      }
      .r-h{position:absolute;top:50%;left:0;right:0;height:1px;background:rgba(0,240,255,0.07);}
      .r-v{position:absolute;left:50%;top:0;bottom:0;width:1px;background:rgba(0,240,255,0.07);}
      @keyframes sweep{from{transform:rotate(0)}to{transform:rotate(360deg)}}

      /* ── Divider marquee ── */
      .div-line {
        overflow:hidden;white-space:nowrap;padding:14px 0;
        border-top:1px solid rgba(0,240,255,0.05);
        border-bottom:1px solid rgba(0,240,255,0.05);
      }
      .div-inner{display:inline-flex;animation:marquee-d 28s linear infinite;}
      @keyframes marquee-d{from{transform:translateX(0)}to{transform:translateX(-50%)}}
      .div-item {
        font-family:'IBM Plex Mono',monospace;
        font-size:9px;letter-spacing:.24em;text-transform:uppercase;
        color:rgba(0,240,255,0.2);padding:0 28px;
        display:inline-flex;align-items:center;gap:28px;
      }
      .div-item::after{content:'✦';opacity:.4;font-size:7px;}

      /* ── Skill rows ── */
      .sk-row {
        display:flex;align-items:center;padding:15px 0;
        border-bottom:1px solid rgba(0,240,255,0.05);
        cursor:none;position:relative;overflow:hidden;
        transition:padding .25s;
      }
      .sk-row::before {
        content:'';position:absolute;inset:0;
        background:rgba(0,240,255,0.04);
        transform:translateX(-100%);transition:transform .35s ease;
      }
      .sk-row:hover::before{transform:translateX(0);}
      .sk-row:hover{padding-left:10px;}
      .sk-row:hover .sk-nm{color:${C.cyan};}
      .sk-num{font-family:'IBM Plex Mono',monospace;font-size:9px;color:${C.muted};width:30px;flex-shrink:0;letter-spacing:.1em;}
      .sk-nm{font-family:'Unbounded',sans-serif;font-size:clamp(13px,1.5vw,17px);font-weight:300;color:${C.white};flex:1;transition:color .2s;position:relative;z-index:1;}
      .sk-cat{font-family:'IBM Plex Mono',monospace;font-size:9px;color:${C.muted};letter-spacing:.12em;text-transform:uppercase;position:relative;z-index:1;}
      .sk-bar{width:56px;height:1px;margin-left:20px;background:rgba(0,240,255,0.1);position:relative;z-index:1;flex-shrink:0;}
      .sk-fill{height:100%;background:${C.cyan};box-shadow:0 0 6px ${C.cyan};}

      /* ── Project cards ── */
      .pc {
        position:relative;overflow:hidden;
        border:1px solid rgba(0,240,255,0.07);
        background:rgba(4,4,18,0.45);
        backdrop-filter:blur(14px);cursor:none;
        transition:border-color .4s;
      }
      .pc:hover{border-color:rgba(0,240,255,0.3);}
      .pc-img {
        width:100%;height:100%;object-fit:cover;display:block;
        transition:transform .8s cubic-bezier(.22,1,.36,1),filter .4s;
        filter:grayscale(55%) brightness(.65);
      }
      .pc:hover .pc-img{transform:scale(1.06);filter:grayscale(0%) brightness(.82);}
      .pc-ov {
        position:absolute;inset:0;
        background:linear-gradient(to top,rgba(2,2,10,0.97) 0%,rgba(2,2,10,0.25) 55%,transparent 100%);
        display:flex;flex-direction:column;justify-content:flex-end;
        padding:28px 24px;
        transform:translateY(6px);transition:transform .4s;
      }
      .pc:hover .pc-ov{transform:translateY(0);}
      .pc-num{font-family:'IBM Plex Mono',monospace;font-size:9px;color:${C.cyan};letter-spacing:.2em;margin-bottom:8px;}
      .pc-title{font-family:'Unbounded',sans-serif;font-size:clamp(18px,2.2vw,26px);font-weight:700;color:${C.white};line-height:.92;margin-bottom:10px;white-space:pre-line;}
      .pc-sub{font-family:'IBM Plex Mono',monospace;font-size:9px;color:${C.cyan}77;letter-spacing:.1em;margin-bottom:12px;}
      .pc-desc{font-size:12px;color:rgba(244,240,232,0.5);font-weight:300;line-height:1.8;max-height:0;overflow:hidden;transition:max-height .4s ease,opacity .4s;opacity:0;}
      .pc:hover .pc-desc{max-height:80px;opacity:1;}
      .pc-tags{display:flex;flex-wrap:wrap;gap:5px;margin-top:12px;}
      .pc-tag{font-family:'IBM Plex Mono',monospace;font-size:7px;letter-spacing:.1em;text-transform:uppercase;color:${C.muted};border:1px solid rgba(0,240,255,0.1);padding:3px 9px;transition:border-color .2s,color .2s;}
      .pc:hover .pc-tag{border-color:rgba(0,240,255,0.22);color:${C.cyan}88;}

      /* ── Public rows ── */
      .pub {
        display:flex;align-items:center;padding:20px 0;
        border-bottom:1px solid rgba(0,240,255,0.05);
        cursor:none;position:relative;overflow:hidden;
        text-decoration:none;color:inherit;
        transition:padding .25s;
      }
      .pub::before{content:'';position:absolute;bottom:-1px;left:0;width:0;height:1px;background:${C.cyan};box-shadow:0 0 8px ${C.cyan};transition:width .5s ease;}
      .pub:hover::before{width:100%;}
      .pub:hover{padding-left:10px;}
      .pub-num{font-family:'IBM Plex Mono',monospace;font-size:9px;color:${C.muted};width:34px;flex-shrink:0;letter-spacing:.1em;}
      .pub-img{width:58px;height:38px;object-fit:cover;flex-shrink:0;filter:grayscale(75%) brightness(.55);margin-right:18px;transition:filter .3s;}
      .pub:hover .pub-img{filter:grayscale(0%) brightness(.88);}
      .pub-title{font-family:'Unbounded',sans-serif;font-size:clamp(13px,1.8vw,19px);font-weight:400;color:${C.white};flex:1;transition:color .2s;}
      .pub:hover .pub-title{color:${C.cyan};}
      .pub-sub{font-family:'IBM Plex Mono',monospace;font-size:8px;color:${C.muted};letter-spacing:.1em;margin-right:28px;}
      .pub-arr{color:${C.muted};transition:color .2s,transform .2s;}
      .pub:hover .pub-arr{color:${C.cyan};transform:translate(4px,-4px);}

      /* ── CTA ── */
      .cta {
        display:inline-flex;align-items:center;gap:12px;
        padding:17px 40px;background:transparent;
        border:1px solid ${C.cyan};color:${C.cyan};
        font-family:'Unbounded',sans-serif;font-size:12px;font-weight:400;
        letter-spacing:.14em;text-transform:uppercase;
        cursor:none;position:relative;overflow:hidden;transition:color .3s;
      }
      .cta::before{content:'';position:absolute;inset:0;background:${C.cyan};transform:translateX(-100%);transition:transform .35s cubic-bezier(.77,0,.18,1);}
      .cta:hover{color:${C.bg};}
      .cta:hover::before{transform:translateX(0);}
      .cta span,.cta svg{position:relative;z-index:1;}
      .cta-ghost {
        display:inline-flex;align-items:center;gap:12px;
        padding:17px 40px;background:transparent;
        border:1px solid rgba(244,240,232,0.1);color:rgba(244,240,232,0.45);
        font-family:'Unbounded',sans-serif;font-size:12px;
        letter-spacing:.14em;text-transform:uppercase;
        cursor:none;transition:border-color .3s,color .3s;
      }
      .cta-ghost:hover{border-color:rgba(244,240,232,0.3);color:${C.white};}

      /* ── Contact form ── */
      .cf{border-bottom:1px solid rgba(0,240,255,0.08);position:relative;margin-bottom:22px;transition:border-color .3s;}
      .cf:focus-within{border-color:${C.cyan};}
      .cf input,.cf textarea{width:100%;background:transparent;border:none;outline:none;padding:28px 0 10px;font-size:14px;color:${C.white};font-family:'Syne',sans-serif;}
      .cf textarea{resize:none;}
      .cf label{position:absolute;top:16px;left:0;font-family:'IBM Plex Mono',monospace;font-size:9px;letter-spacing:.2em;text-transform:uppercase;color:${C.muted};pointer-events:none;transition:all .2s;}
      .cf input:focus~label,.cf input:not(:placeholder-shown)~label,
      .cf textarea:focus~label,.cf textarea:not(:placeholder-shown)~label{top:4px;font-size:8px;color:${C.cyan};}
      .cf::after{content:'';position:absolute;bottom:-1px;left:0;right:0;height:1px;background:${C.cyan};box-shadow:0 0 8px ${C.cyan};transform:scaleX(0);transition:transform .35s ease;transform-origin:left;}
      .cf:focus-within::after{transform:scaleX(1);}

      /* ── About photo ── */
      .ap-wrap{position:relative;}
      .ap-wrap::before{content:'';position:absolute;top:-10px;right:-10px;width:100%;height:100%;border:1px solid rgba(0,240,255,0.18);z-index:0;}

      /* ── Ping ── */
      @keyframes ping2{0%{transform:scale(1);opacity:1}100%{transform:scale(2.4);opacity:0}}
      .ping2{animation:ping2 2s ease-out infinite;}

      /* ── Scroll hint ── */
      @keyframes sdrop{0%,100%{opacity:.3;transform:translateY(0)}50%{opacity:1;transform:translateY(8px)}}
      .sdrop{animation:sdrop 2.2s ease-in-out infinite;}

      /* ── Mobile ── */
      @media(max-width:768px){
        .sec{padding:110px 24px 80px;}
        #nav{padding:16px 24px;}
        #side-left{display:none;}
        .about-grid{grid-template-columns:1fr!important;}
        .feat-grid{grid-template-columns:1fr!important;}
      }
    `;
    document.head.appendChild(s);
    return () => document.head.removeChild(s);
  }, []);
  return null;
};

// ════════════════════════════════════════════════════════════════
// CURSOR
// ════════════════════════════════════════════════════════════════
const Cursor = () => {
  const outer = useRef(null);
  const inner = useRef(null);
  const vline = useRef(null);
  const hline = useRef(null);
  const m = useRef({ x:0, y:0 });
  const o = useRef({ x:0, y:0 });
  const raf = useRef(null);

  useEffect(() => {
    const mv = (e) => {
      m.current = { x:e.clientX, y:e.clientY };
      if (inner.current){ inner.current.style.left=e.clientX+"px"; inner.current.style.top=e.clientY+"px"; }
      if (vline.current){ vline.current.style.left=e.clientX+"px"; vline.current.style.top=e.clientY+"px"; }
      if (hline.current){ hline.current.style.left=e.clientX+"px"; hline.current.style.top=e.clientY+"px"; }
    };
    window.addEventListener("mousemove", mv);
    const tick = () => {
      o.current.x += (m.current.x - o.current.x) * 0.08;
      o.current.y += (m.current.y - o.current.y) * 0.08;
      if (outer.current){ outer.current.style.left=o.current.x+"px"; outer.current.style.top=o.current.y+"px"; }
      raf.current = requestAnimationFrame(tick);
    };
    tick();
    const on  = (e) => { if (outer.current && e.target.closest("a,button,.pc,.pub,.cta,.cta-ghost,.sk-row")) outer.current.classList.add("locked"); };
    const off = () => { if (outer.current) outer.current.classList.remove("locked"); };
    document.addEventListener("mouseover", on);
    document.addEventListener("mouseout", off);
    return () => {
      window.removeEventListener("mousemove", mv);
      cancelAnimationFrame(raf.current);
      document.removeEventListener("mouseover", on);
      document.removeEventListener("mouseout", off);
    };
  }, []);

  return (
    <>
      <div id="c-outer" ref={outer} />
      <div id="c-inner" ref={inner} />
      <div id="c-vline" ref={vline} />
      <div id="c-hline" ref={hline} />
    </>
  );
};

// ════════════════════════════════════════════════════════════════
// LOADER
// ════════════════════════════════════════════════════════════════
const Loader = ({ onDone }) => {
  const [pct, setPct]   = useState(0);
  const [out, setOut]   = useState(false);

  useEffect(() => {
    let p = 0;
    const iv = setInterval(() => {
      p += Math.random() * 3.8 + 0.4;
      if (p >= 100) { p = 100; clearInterval(iv); }
      setPct(Math.floor(p));
    }, 42);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    if (pct === 100) {
      setTimeout(() => { setOut(true); setTimeout(onDone, 850); }, 450);
    }
  }, [pct]);

  return (
    <div id="loader" className={out ? "out" : ""}>
      <div className="radar">
        <div className="r-h"/><div className="r-v"/>
        <div className="r-sweep"/><div className="r-dot"/>
      </div>
      <div style={{ textAlign:"center", marginBottom:32 }}>
        <div className="f-display" style={{ fontSize:"clamp(11px,1.4vw,13px)", letterSpacing:".35em", textTransform:"uppercase", color:C.cyan, marginBottom:6 }}>
          ABDIKARIM.DEV
        </div>
        <div className="f-mono" style={{ fontSize:9, letterSpacing:".22em", textTransform:"uppercase", color:C.muted }}>
          PORTFOLIO_2025 // LOADING
        </div>
      </div>
      <div style={{ width:"clamp(200px,28vw,360px)" }}>
        <div style={{ height:1, background:"rgba(0,240,255,0.1)", marginBottom:10, position:"relative" }}>
          <div style={{ height:"100%", background:C.cyan, width:`${pct}%`, boxShadow:`0 0 12px ${C.cyan},0 0 28px ${C.cyan}44`, transition:"width .08s linear" }} />
        </div>
        <div style={{ display:"flex", justifyContent:"space-between" }}>
          <span className="f-mono" style={{ fontSize:8, letterSpacing:".2em", color:C.muted, textTransform:"uppercase" }}>SCANNING</span>
          <span className="f-mono" style={{ fontSize:8, color:C.cyan, letterSpacing:".1em" }}>{pct}%</span>
        </div>
      </div>
    </div>
  );
};

// ════════════════════════════════════════════════════════════════
// VIDEO SCRUBBER
// ════════════════════════════════════════════════════════════════
const VideoScrub = ({ scrollProg }) => {
  const vidRef = useRef(null);
  const raf    = useRef(null);
  const DURATION = 20.1;

  useEffect(() => {
    const vid = vidRef.current;
    if (!vid) return;
    vid.pause();
    vid.currentTime = 0;
    const tick = () => {
      if (vid.readyState >= 2) {
        const target = scrollProg.current * DURATION;
        vid.currentTime += (target - vid.currentTime) * 0.09;
      }
      raf.current = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf.current);
  }, []);

  return (
    <div id="vid-wrap">
      <video ref={vidRef} src={bgVideo} muted playsInline preload="auto" />
      <div id="vid-overlay" />
      <div id="vid-scan" />
    </div>
  );
};

// ════════════════════════════════════════════════════════════════
// THREE.JS
// ════════════════════════════════════════════════════════════════
const CC3 = new THREE.Color(C.cyan);

const Particles3D = ({ count=110 }) => {
  const pts = useRef();
  const pos = useRef(Float32Array.from({ length:count*3 }, () => (Math.random()-.5)*24));
  const spd = useRef(Array.from({ length:count }, () => (Math.random()-.5)*0.004));
  useFrame(() => {
    if (!pts.current) return;
    const arr = pts.current.geometry.attributes.position.array;
    for (let i=0;i<count;i++){
      arr[i*3+1] += spd.current[i];
      if (arr[i*3+1]>12) arr[i*3+1]=-12;
      if (arr[i*3+1]<-12) arr[i*3+1]=12;
    }
    pts.current.geometry.attributes.position.needsUpdate = true;
  });
  return (
    <points ref={pts}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={pos.current} count={count} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color={CC3} size={0.032} transparent opacity={0.55} sizeAttenuation />
    </points>
  );
};

const WireOrb3D = () => {
  const m=useRef(); const r1=useRef(); const r2=useRef(); const r3=useRef();
  useFrame(({clock}) => {
    const t=clock.elapsedTime;
    if(m.current){m.current.rotation.x=t*.11;m.current.rotation.y=t*.15;}
    if(r1.current)r1.current.rotation.z=t*.07;
    if(r2.current)r2.current.rotation.z=-t*.055;
    if(r3.current){r3.current.rotation.x=t*.04;r3.current.rotation.z=t*.035;}
  });
  return (
    <group position={[3.2,0.5,-2]}>
      <Float speed={1} floatIntensity={0.5} rotationIntensity={0.2}>
        <mesh ref={m}>
          <icosahedronGeometry args={[1.05,1]}/>
          <meshBasicMaterial color={CC3} wireframe transparent opacity={0.16}/>
        </mesh>
      </Float>
      {[
        {ref:r1,r:2.0,t:0.006,rot:[Math.PI/2,0,0],op:0.28},
        {ref:r2,r:2.7,t:0.004,rot:[Math.PI/3,Math.PI/6,0],op:0.16},
        {ref:r3,r:3.3,t:0.003,rot:[Math.PI/5,Math.PI/4,0],op:0.09},
      ].map((o,i)=>(
        <mesh key={i} ref={o.ref} rotation={o.rot}>
          <torusGeometry args={[o.r,o.t,8,120]}/>
          <meshBasicMaterial color={CC3} transparent opacity={o.op}/>
        </mesh>
      ))}
      <mesh><sphereGeometry args={[0.16,12,12]}/><meshBasicMaterial color={CC3} transparent opacity={0.9}/></mesh>
    </group>
  );
};

const CamDrift3D = ({ prog }) => {
  const { camera } = useThree();
  useFrame(() => {
    const p = prog.current;
    camera.position.x += (Math.sin(p*Math.PI*1.2)*1.4 - camera.position.x)*0.028;
    camera.position.y += (-p*1.4+0.3 - camera.position.y)*0.028;
    camera.position.z += (5.5+Math.sin(p*Math.PI)*0.9 - camera.position.z)*0.028;
    camera.lookAt(Math.sin(p*Math.PI*0.7)*0.4,-p*0.15,0);
  });
  return null;
};

const ThreeScene = ({ prog }) => (
  <div id="three-wrap">
    <Canvas dpr={[1,1.5]} gl={{ antialias:true, alpha:true }}>
      <PerspectiveCamera makeDefault fov={58} position={[0,0,5.5]}/>
      <ambientLight intensity={0.1}/>
      <pointLight position={[3,3,3]} color={CC3} intensity={1.3}/>
      <Suspense fallback={null}>
        <Stars radius={70} depth={50} count={1600} factor={2.5} fade speed={0.3}/>
        <Particles3D count={100}/>
        <WireOrb3D/>
        <CamDrift3D prog={prog}/>
      </Suspense>
    </Canvas>
  </div>
);

// ════════════════════════════════════════════════════════════════
// HELPERS
// ════════════════════════════════════════════════════════════════
const FadeUp = ({ children, delay=0, x=0 }) => {
  const ref = useRef(null);
  const inV = useInView(ref, { once:true, margin:"-80px" });
  return (
    <motion.div ref={ref}
      initial={{ opacity:0, y:44, x }}
      animate={inV?{opacity:1,y:0,x:0}:{}}
      transition={{ duration:.9, delay, ease:[.22,1,.36,1] }}>
      {children}
    </motion.div>
  );
};

const Div = ({ items }) => (
  <div className="div-line">
    <div className="div-inner">
      {[...items,...items,...items,...items].map((t,i)=>(
        <span key={i} className="div-item">{t}</span>
      ))}
    </div>
  </div>
);

// ════════════════════════════════════════════════════════════════
// NAV
// ════════════════════════════════════════════════════════════════
const Nav = ({ active, scrolled, goTo }) => (
  <div id="nav" className={scrolled?"scrolled":""}>
    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
      <div style={{ width:28,height:28,border:`1px solid ${C.cyan}`,borderRadius:"50%",overflow:"hidden",flexShrink:0,boxShadow:`0 0 12px ${C.cyan}44` }}>
        <img src={meImg} alt="" style={{ width:"100%",height:"100%",objectFit:"cover" }}/>
      </div>
      <span className="f-mono" style={{ fontSize:10,letterSpacing:".24em",textTransform:"uppercase",color:C.cyan }}>Abdikarim</span>
    </div>

    <div style={{ display:"flex",gap:36,alignItems:"center" }}>
      {SECTIONS.map((s,i)=>(
        <button key={s} onClick={()=>goTo(s)} style={{
          background:"none",border:"none",cursor:"none",
          fontFamily:"'IBM Plex Mono',monospace",fontSize:9,
          letterSpacing:".2em",textTransform:"uppercase",
          color:active===i?C.cyan:C.muted,
          transition:"color .25s",position:"relative",paddingBottom:5,
        }}>
          {s}
          {active===i&&(
            <motion.span layoutId="nl" style={{
              position:"absolute",bottom:0,left:0,right:0,
              height:1,background:C.cyan,display:"block",
              boxShadow:`0 0 8px ${C.cyan}`,
            }}/>
          )}
        </button>
      ))}
    </div>

    <div style={{ display:"flex",alignItems:"center",gap:8 }}>
      <div style={{ position:"relative",width:6,height:6 }}>
        <div className="ping2" style={{ position:"absolute",inset:0,borderRadius:"50%",background:C.cyan,opacity:.35 }}/>
        <div style={{ width:6,height:6,borderRadius:"50%",background:C.cyan,boxShadow:`0 0 8px ${C.cyan}` }}/>
      </div>
      <span className="f-mono" style={{ fontSize:9,letterSpacing:".16em",textTransform:"uppercase",color:C.muted }}>Available</span>
    </div>
  </div>
);

// ════════════════════════════════════════════════════════════════
// HERO
// ════════════════════════════════════════════════════════════════
const Hero = ({ goTo }) => (
  <section id="home" className="sec">
    <div className="ghost">00</div>
    <div style={{ position:"relative",zIndex:1,maxWidth:960 }}>
      <FadeUp delay={0}>
        <div className="eyebrow">Frontend Developer — React · Vue · TypeScript</div>
      </FadeUp>

      {/* Split name — clips out of overflow */}
      {["ABDI","KARIM"].map((word,wi)=>(
        <div key={wi} style={{ overflow:"hidden", lineHeight:.84, marginBottom: wi===0?2:36 }}>
          <motion.div
            initial={{ y:"112%" }} animate={{ y:0 }}
            transition={{ duration:1.1, delay:0.06+wi*0.1, ease:[.22,1,.36,1] }}>
            <div className="f-display" style={{
              fontSize:"clamp(90px,16vw,220px)",
              fontWeight:900,
              color: wi===0 ? "transparent" : C.cyan,
              WebkitTextStroke: wi===0 ? `1.5px ${C.white}` : "none",
              textShadow: wi===1 ? `0 0 80px ${C.cyan}28` : "none",
              letterSpacing:"-.02em",
            }}>{word}</div>
          </motion.div>
        </div>
      ))}

      <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.42}}
        style={{ display:"flex",alignItems:"flex-start",gap:28,marginBottom:52 }}>
        <div style={{ width:1,height:72,flexShrink:0,marginTop:2,background:`linear-gradient(to bottom,${C.cyan},transparent)`,boxShadow:`0 0 10px ${C.cyan}44` }}/>
        <div>
          <p className="f-mono" style={{ fontSize:"clamp(10px,1.1vw,12px)",letterSpacing:".2em",textTransform:"uppercase",color:C.muted,marginBottom:12 }}>
            Turning ideas into fast · responsive web apps
          </p>
          <p style={{ fontSize:15,fontWeight:300,color:C.muted,maxWidth:400,lineHeight:1.9 }}>
            I build digital products that people actually use — clean code, sharp UI, real results.
          </p>
        </div>
      </motion.div>

      <motion.div initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.55}}
        style={{ display:"flex",gap:14,flexWrap:"wrap",marginBottom:72 }}>
        <button className="cta" onClick={()=>goTo("projects")}>
          <span>View Work</span><ArrowRight size={13} weight="bold" style={{position:"relative",zIndex:1}}/>
        </button>
        <button className="cta-ghost" onClick={()=>goTo("contact")}>Get In Touch</button>
      </motion.div>

      <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{duration:.8,delay:.7}}
        style={{ display:"flex",gap:0,borderTop:`1px solid rgba(0,240,255,0.1)`,paddingTop:24 }}>
        {[
          {n:"10+",l:"Projects Built"},
          {n:"1+", l:"Years Exp."},
          {n:"14+",l:"Technologies"},
          {n:"7",  l:"Live Products"},
        ].map((s,i)=>(
          <div key={s.l} style={{ flex:1,paddingRight:20,borderRight:i<3?`1px solid rgba(0,240,255,0.07)`:"none",marginRight:i<3?20:0 }}>
            <div className="f-display" style={{ fontSize:"clamp(26px,3.5vw,40px)",fontWeight:700,color:i===0?C.cyan:C.white,lineHeight:1,textShadow:i===0?`0 0 28px ${C.cyan}44`:"none" }}>{s.n}</div>
            <div className="f-mono" style={{ fontSize:8,color:C.muted,marginTop:5,letterSpacing:".12em",textTransform:"uppercase" }}>{s.l}</div>
          </div>
        ))}
      </motion.div>
    </div>

    <div className="sdrop" style={{ position:"absolute",bottom:36,left:"7vw",display:"flex",alignItems:"center",gap:12 }}>
      <div style={{ width:1,height:50,background:`linear-gradient(to bottom,transparent,${C.cyan})` }}/>
      <span className="f-mono" style={{ fontSize:8,color:C.muted,letterSpacing:".22em",textTransform:"uppercase" }}>Scroll</span>
    </div>
  </section>
);

// ════════════════════════════════════════════════════════════════
// ABOUT
// ════════════════════════════════════════════════════════════════
const About = () => (
  <section id="about" className="sec">
    <div className="ghost">01</div>
    <div className="about-grid" style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"6vw",alignItems:"center",position:"relative",zIndex:1,maxWidth:1100 }}>
      <FadeUp delay={0} x={-28}>
        <div className="ap-wrap">
          <img src={image} alt="Abdikarim" style={{ width:"100%",display:"block",objectFit:"cover",objectPosition:"top",aspectRatio:"3/4",filter:"grayscale(18%) contrast(1.04)",position:"relative",zIndex:1 }}/>
          <div style={{ position:"absolute",bottom:0,left:0,right:0,height:3,background:C.cyan,boxShadow:`0 0 20px ${C.cyan}`,zIndex:2 }}/>
          <div className="f-mono" style={{ position:"absolute",top:22,left:0,background:C.cyan,color:C.bg,padding:"6px 12px",fontSize:9,letterSpacing:".18em",textTransform:"uppercase",writingMode:"vertical-rl",transform:"rotate(180deg)",zIndex:2 }}>
            Frontend Dev — 2024
          </div>
        </div>
      </FadeUp>

      <div>
        <FadeUp delay={0.1}><div className="eyebrow">01 — About</div></FadeUp>
        <FadeUp delay={0.18}>
          <h2 className="f-display" style={{ fontSize:"clamp(38px,5vw,68px)",fontWeight:700,lineHeight:.9,marginBottom:32,color:C.white }}>
            I BUILD<br/>
            <span style={{ color:"transparent",WebkitTextStroke:`1.5px ${C.white}` }}>THINGS</span><br/>
            THAT <span style={{ color:C.cyan,textShadow:`0 0 40px ${C.cyan}44` }}>WORK.</span>
          </h2>
        </FadeUp>
        <FadeUp delay={0.25}>
          <p style={{ fontSize:15,fontWeight:300,color:C.muted,lineHeight:1.95,marginBottom:18 }}>
            Frontend Developer with 1+ year building{" "}
            <span style={{ color:C.white }}>dashboards, landing pages, and mobile UIs</span>{" "}
            that solve real problems for real clients.
          </p>
        </FadeUp>
        <FadeUp delay={0.31}>
          <p style={{ fontSize:15,fontWeight:300,color:C.muted,lineHeight:1.95,marginBottom:40 }}>
            Stack: <span style={{ color:C.white }}>React, Vue, TypeScript, Firebase, React Native.</span>{" "}
            I care about the details — spacing, performance, and micro-interactions.
          </p>
        </FadeUp>
        <FadeUp delay={0.37}>
          <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",borderTop:`1px solid rgba(0,240,255,0.09)` }}>
            {[{n:"10+",l:"Projects"},{n:"1+",l:"Years"},{n:"14+",l:"Tech"}].map((m,i)=>(
              <div key={m.l} style={{ padding:"18px 14px",borderRight:i<2?`1px solid rgba(0,240,255,0.07)`:"none" }}>
                <div className="f-display" style={{ fontSize:32,fontWeight:700,color:C.cyan,lineHeight:1 }}>{m.n}</div>
                <div className="f-mono" style={{ fontSize:9,color:C.muted,marginTop:4,letterSpacing:".14em",textTransform:"uppercase" }}>{m.l}</div>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </div>
  </section>
);

// ════════════════════════════════════════════════════════════════
// SKILLS
// ════════════════════════════════════════════════════════════════
const Skills = () => (
  <section id="skills" className="sec" style={{ background:"rgba(4,4,18,0.5)",backdropFilter:"blur(12px)" }}>
    <div className="ghost">02</div>
    <div style={{ position:"relative",zIndex:1,maxWidth:860 }}>
      <FadeUp delay={0}><div className="eyebrow">02 — Skills</div></FadeUp>
      <FadeUp delay={.08}>
        <h2 className="f-display" style={{ fontSize:"clamp(42px,6vw,78px)",fontWeight:700,lineHeight:.88,marginBottom:56,color:C.white }}>
          MY <span style={{ color:C.cyan }}>STACK</span>
          <span style={{ color:"transparent",WebkitTextStroke:`1.5px ${C.white}` }}>.</span>
        </h2>
      </FadeUp>
      <FadeUp delay={.13}>
        <div className="f-mono" style={{ fontSize:10,color:C.cyanD,letterSpacing:".18em",marginBottom:18 }}>
          $ ls -la /skills/ --sort=proficiency
        </div>
      </FadeUp>

      <div style={{ borderTop:`1px solid rgba(0,240,255,0.07)` }}>
        {SKILLS.map((s,i)=>(
          <motion.div key={i} className="sk-row"
            initial={{ opacity:0,x:-20 }}
            whileInView={{ opacity:1,x:0 }}
            viewport={{ once:true }}
            transition={{ delay:i*.04,duration:.55,ease:[.22,1,.36,1] }}>
            <div className="sk-num">{String(i+1).padStart(2,"0")}</div>
            <div className="sk-nm">{s.name}</div>
            <div className="sk-cat">{s.cat}</div>
            <div className="sk-bar"><div className="sk-fill" style={{ width:`${s.pct}%` }}/></div>
          </motion.div>
        ))}
      </div>
      <FadeUp delay={.6}>
        <div className="f-mono" style={{ fontSize:9,color:C.muted,marginTop:14,letterSpacing:".14em" }}>
          // {SKILLS.length} technologies · always learning more
        </div>
      </FadeUp>
    </div>
  </section>
);

// ════════════════════════════════════════════════════════════════
// PROJECTS
// ════════════════════════════════════════════════════════════════
const Projects = () => (
  <section id="projects" className="sec" style={{ minHeight:"auto",paddingBottom:120 }}>
    <div className="ghost">03</div>
    <div style={{ position:"relative",zIndex:1,width:"100%" }}>
      <FadeUp delay={0}><div className="eyebrow">03 — Work</div></FadeUp>
      <FadeUp delay={.08}>
        <h2 className="f-display" style={{ fontSize:"clamp(42px,6vw,78px)",fontWeight:700,lineHeight:.88,marginBottom:60,color:C.white }}>
          FEATURED <span style={{ color:C.cyan,textShadow:`0 0 60px ${C.cyan}28` }}>PROJECTS</span>
          <span style={{ color:"transparent",WebkitTextStroke:`1.5px ${C.white}` }}>.</span>
        </h2>
      </FadeUp>

      {/* Cinematic card grid */}
      <PhotoProvider>
        <div className="feat-grid" style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:2,marginBottom:80 }}>
          {FEATURED.map((p,idx)=>(
            <motion.div key={p.id} className="pc"
              style={{ height:idx===1?510:400 }}
              initial={{ opacity:0,y:52 }}
              whileInView={{ opacity:1,y:0 }}
              viewport={{ once:true }}
              transition={{ delay:idx*.13,duration:.85,ease:[.22,1,.36,1] }}>
              <PhotoView src={p.shots[0]}>
                <img src={p.shots[0]} alt={p.title} className="pc-img" style={{ height:"100%",cursor:"zoom-in" }}/>
              </PhotoView>
              <div className="pc-ov">
                <div className="pc-num">{p.num} — {p.year}</div>
                <div className="pc-title">{p.title}</div>
                <div className="pc-sub">{p.sub}</div>
                <div className="pc-desc">{p.desc}</div>
                <div className="pc-tags">
                  {p.tags.map(t=><span key={t} className="pc-tag">{t}</span>)}
                </div>
                <div style={{ display:"flex",gap:4,marginTop:10 }}>
                  {p.shots.slice(1).map((img,j)=>(
                    <PhotoView key={j} src={img}>
                      <img src={img} alt="" style={{ width:42,height:30,objectFit:"cover",cursor:"zoom-in",opacity:.55,border:`1px solid rgba(0,240,255,0.18)`,transition:"opacity .2s" }}
                        onMouseEnter={e=>e.currentTarget.style.opacity="1"}
                        onMouseLeave={e=>e.currentTarget.style.opacity=".55"}/>
                    </PhotoView>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </PhotoProvider>

      {/* Public — table rows */}
      <FadeUp delay={0}>
        <div style={{ display:"flex",alignItems:"center",gap:20,marginBottom:18 }}>
          <h3 className="f-display" style={{ fontSize:"clamp(16px,2vw,22px)",fontWeight:400,color:C.muted,letterSpacing:".08em",whiteSpace:"nowrap" }}>
            PUBLIC WORK
          </h3>
          <div style={{ flex:1,height:1,background:`rgba(0,240,255,0.07)` }}/>
        </div>
      </FadeUp>

      <div style={{ borderTop:`1px solid rgba(0,240,255,0.05)` }}>
        {PUBLIC.map((p,i)=>(
          <motion.a key={p.id} href={p.link} target="_blank" rel="noopener noreferrer"
            className="pub"
            initial={{ opacity:0,x:-18 }}
            whileInView={{ opacity:1,x:0 }}
            viewport={{ once:true }}
            transition={{ delay:i*.09,duration:.6,ease:[.22,1,.36,1] }}>
            <div className="pub-num">{p.num}</div>
            <img src={p.img} alt={p.title} className="pub-img"/>
            <div className="pub-title">{p.title}</div>
            <div className="pub-sub">{p.sub}</div>
            <div style={{ display:"flex",gap:6,marginRight:22 }}>
              {p.tags.slice(0,2).map(t=>(
                <span key={t} className="f-mono" style={{ fontSize:8,border:`1px solid rgba(0,240,255,0.09)`,padding:"3px 8px",color:C.muted,letterSpacing:".08em" }}>{t}</span>
              ))}
            </div>
            <ArrowUpRight size={15} className="pub-arr"/>
          </motion.a>
        ))}
      </div>
    </div>
  </section>
);

// ════════════════════════════════════════════════════════════════
// CONTACT
// ════════════════════════════════════════════════════════════════
const Contact = ({ formRef, sendEmail }) => (
  <section id="contact" className="sec" style={{ background:"rgba(2,2,14,0.65)",backdropFilter:"blur(20px)" }}>
    <div className="ghost">04</div>
    <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"7vw",alignItems:"start",position:"relative",zIndex:1,maxWidth:1100 }}>
      <div>
        <FadeUp delay={0}><div className="eyebrow">04 — Contact</div></FadeUp>
        <FadeUp delay={.1}>
          <h2 className="f-display" style={{ fontSize:"clamp(44px,6.5vw,85px)",fontWeight:900,lineHeight:.85,marginBottom:26,color:C.white }}>
            LET'S<br/>
            <span style={{ color:C.cyan,textShadow:`0 0 60px ${C.cyan}44` }}>WORK</span><br/>
            <span style={{ color:"transparent",WebkitTextStroke:`1.5px ${C.white}` }}>TOGETHER</span>
            <span style={{ color:C.cyan }}>.</span>
          </h2>
        </FadeUp>
        <FadeUp delay={.2}>
          <p style={{ fontSize:14,fontWeight:300,color:C.muted,lineHeight:1.95,marginBottom:44 }}>
            Have a project in mind or want to discuss opportunities? I'm always open to interesting projects and collaborations.
          </p>
        </FadeUp>
        <FadeUp delay={.28}>
          {[
            { icon:<EnvelopeSimple size={15}/>, label:"Email", val:"abdikarim.dev01@gmail.com", href:"mailto:abdikarim.dev01@gmail.com" },
            { icon:<GlobeHemisphereEast size={15}/>, label:"Status", val:"Open to interesting projects" },
          ].map((item,i)=>(
            <div key={i} style={{ display:"flex",alignItems:"center",gap:16,padding:"15px 0",borderBottom:`1px solid rgba(0,240,255,0.06)` }}>
              <div style={{ width:36,height:36,border:`1px solid rgba(0,240,255,0.18)`,display:"flex",alignItems:"center",justifyContent:"center",color:C.cyan,flexShrink:0 }}>{item.icon}</div>
              <div>
                <div className="f-mono" style={{ fontSize:8,color:C.muted,textTransform:"uppercase",letterSpacing:".18em",marginBottom:3 }}>{item.label}</div>
                {item.href
                  ? <a href={item.href} style={{ fontSize:11,color:C.white,textDecoration:"none",fontFamily:"'IBM Plex Mono',monospace",transition:"color .2s" }}
                      onMouseEnter={e=>e.currentTarget.style.color=C.cyan}
                      onMouseLeave={e=>e.currentTarget.style.color=C.white}>{item.val}</a>
                  : <span style={{ fontSize:11,color:C.white,fontFamily:"'IBM Plex Mono',monospace" }}>{item.val}</span>}
              </div>
            </div>
          ))}
        </FadeUp>
        <FadeUp delay={.36}>
          <div style={{ display:"flex",gap:1,marginTop:34,border:`1px solid rgba(0,240,255,0.1)` }}>
            {[
              { href:"https://www.linkedin.com/in/abdikarim-dev-b6a94b388/",icon:<LinkedinLogo size={16}/>,label:"LinkedIn" },
              { href:"https://github.com/AbdikarimDev/",icon:<GithubLogo size={16}/>,label:"GitHub" },
              { href:"https://x.com/AbdikarimD31284",icon:<TwitterLogo size={16}/>,label:"Twitter" },
            ].map((s,i)=>(
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                style={{ flex:1,display:"flex",alignItems:"center",justifyContent:"center",padding:"17px 0",color:C.muted,textDecoration:"none",borderRight:i<2?`1px solid rgba(0,240,255,0.07)`:"none",transition:"background .25s,color .25s" }}
                onMouseEnter={e=>{e.currentTarget.style.background=C.cyan;e.currentTarget.style.color=C.bg;}}
                onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.color=C.muted;}}>
                {s.icon}
              </a>
            ))}
          </div>
        </FadeUp>
      </div>

      <FadeUp delay={.2} x={28}>
        <form ref={formRef} onSubmit={sendEmail} style={{ display:"flex",flexDirection:"column" }}>
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 22px" }}>
            {[{name:"from_name",label:"Name",type:"text"},{name:"from_email",label:"Email",type:"email"}].map(f=>(
              <div key={f.name} className="cf">
                <input type={f.type} name={f.name} placeholder=" " required/>
                <label>{f.label}</label>
              </div>
            ))}
          </div>
          <div className="cf"><input type="text" name="subject" placeholder=" " required/><label>Subject</label></div>
          <div className="cf"><textarea name="message" rows={5} placeholder=" " required/><label>Message</label></div>
          <button type="submit" className="cta" style={{ width:"100%",justifyContent:"center",marginTop:8,fontSize:13 }}>
            <span>Send Message</span><ArrowRight size={13} weight="bold" style={{position:"relative",zIndex:1}}/>
          </button>
        </form>
      </FadeUp>
    </div>
  </section>
);

// ════════════════════════════════════════════════════════════════
// ROOT
// ════════════════════════════════════════════════════════════════
export default function Portfolio() {
  const [loaded,   setLoaded]   = useState(false);
  const [active,   setActive]   = useState(0);
  const [scrolled, setScrolled] = useState(false);

  const scrollProg = useRef(0);
  const formRef    = useRef();
  const progRef    = useRef(null);
  const lenis      = useRef(null);

  const goTo = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior:"smooth" });
  }, []);

  useEffect(() => {
    if (!loaded) return;

    lenis.current = new Lenis({
      duration: 1.9,
      easing: t => Math.min(1, 1.001 - Math.pow(2,-10*t)),
      smoothWheel: true,
    });

    const onScroll = ({ scroll, limit }) => {
      const prog = Math.min(scroll / Math.max(limit,1), 1);
      scrollProg.current = prog;
      setScrolled(scroll > 60);
      if (progRef.current) progRef.current.style.width = (prog*100)+"%";
      const off = scroll + window.innerHeight*.45;
      let idx = 0;
      SECTIONS.forEach((id,i)=>{ const el=document.getElementById(id); if(el&&el.offsetTop<=off)idx=i; });
      setActive(idx);
    };

    lenis.current.on("scroll", onScroll);
    const raf = t => { lenis.current?.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    return () => lenis.current?.destroy();
  }, [loaded]);

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs.sendForm("service_xgiqm6j","template_3ooghfz",formRef.current,"kr4s2Oa78VlQNVqCR")
      .then(()=>{ toast.success("Message sent!"); formRef.current.reset(); })
      .catch(()=>toast.error("Failed to send."));
  };

  return (
    <>
      <G/>
      <Cursor/>
      <div id="noise"/>

      <AnimatePresence>
        {!loaded && <Loader onDone={()=>setLoaded(true)}/>}
      </AnimatePresence>

      {loaded && (
        <>
          <VideoScrub scrollProg={scrollProg}/>
          <ThreeScene prog={scrollProg}/>
          <div id="vig"/>
          <div id="prog" ref={progRef}/>

          {/* Side dots */}
          <div id="side-left">
            {SECTIONS.map((s,i)=>(
              <div key={s} className={`s-dot${active===i?" active":""}`}
                onClick={()=>goTo(s)} title={s}>
                <span className="s-dot-lbl">{s}</span>
              </div>
            ))}
          </div>

          <Nav active={active} scrolled={scrolled} goTo={goTo}/>

          <div id="content">
            <Hero goTo={goTo}/>
            <Div items={["React","Vue 3","TypeScript","React Native","Firebase","Tailwind","Figma","Laravel","Git","Vite","Postman","Pinia"]}/>
            <About/>
            <Div items={["Frontend","Mobile","Backend","Design","Build","Ship","Deploy","Craft"]}/>
            <Skills/>
            <Div items={["Client Dashboard","DailyTrack","FreshBowl","NovaPOS","TaskFlow","Moshify","Whitepace"]}/>
            <Projects/>
            <Div items={["Let's Talk","Open to Work","Get In Touch","Hire Me","Let's Build","Collaborate"]}/>
            <Contact formRef={formRef} sendEmail={sendEmail}/>

            <footer style={{ padding:"20px 7vw",display:"flex",justifyContent:"space-between",alignItems:"center",borderTop:`1px solid rgba(0,240,255,0.05)`,background:"rgba(2,2,10,0.88)",backdropFilter:"blur(12px)" }}>
              <span className="f-mono" style={{ fontSize:9,color:C.muted,letterSpacing:".12em" }}>
                © {new Date().getFullYear()} <span style={{ color:C.cyan }}>Abdikarim</span>. Built with React.
              </span>
              <div style={{ display:"flex",alignItems:"center",gap:8 }}>
                <div style={{ width:4,height:4,borderRadius:"50%",background:C.cyan,boxShadow:`0 0 8px ${C.cyan}` }}/>
                <span className="f-mono" style={{ fontSize:9,color:C.muted,letterSpacing:".12em" }}>Frontend Developer</span>
              </div>
            </footer>
          </div>

          <Toaster position="bottom-right" toastOptions={{
            style:{ background:"#04040a",color:C.white,border:`1px solid ${C.cyan}`,fontFamily:"'IBM Plex Mono',monospace",fontSize:11,borderRadius:0,boxShadow:`0 0 24px ${C.cyan}28` },
          }}/>
        </>
      )}
    </>
  );
}
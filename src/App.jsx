/**
 * ABDIKARIM — IMMERSIVE 3D PORTFOLIO
 * Sidewave-inspired: WebGL core · text decryption · scroll-driven camera
 * Aesthetic: Deep space · Electric cyan · Brutal display type
 */

import React, {
  useState, useEffect, useRef, useCallback, useMemo, Suspense,
} from "react";
import emailjs from "@emailjs/browser";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Stars, MeshDistortMaterial, PerspectiveCamera } from "@react-three/drei";
import { motion, AnimatePresence, useInView } from "framer-motion";
import * as THREE from "three";
import {
  EnvelopeSimple, GlobeHemisphereEast,
  LinkedinLogo, GithubLogo, TwitterLogo,
  ArrowUpRight, ArrowRight, List, X,
} from "phosphor-react";
import toast, { Toaster } from "react-hot-toast";
import { PhotoProvider, PhotoView } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";
import Lenis from "lenis";

// ─── Assets ─────────────────────────────────────────────────────────────────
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
  bg:     "#030309",
  cyan:   "#00f0ff",
  cyanD:  "#007a85",
  white:  "#f2f0ea",
  muted:  "#42424e",
  dim:    "#8a8a96",
};

const GLYPHS = "§€£}%$#@&*<>/\\!?+=—{[]^_";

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
const SECTION_LABELS = ["ORIGIN","ABOUT","STACK","WORK","CONTACT"];

// ════════════════════════════════════════════════════════════════
// GLOBAL STYLES
// ════════════════════════════════════════════════════════════════
const G = () => {
  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Unbounded:wght@200;300;400;700;900&family=IBM+Plex+Mono:wght@300;400;500&family=Syne:wght@400;500;600;700;800&display=swap";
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
      ::-webkit-scrollbar { width:2px; }
      ::-webkit-scrollbar-track { background:${C.bg}; }
      ::-webkit-scrollbar-thumb { background:${C.cyan}; }
      ::selection { background:${C.cyan}; color:${C.bg}; }
      a, button { cursor:none; }

      .f-display { font-family:'Unbounded',sans-serif; }
      .f-mono    { font-family:'IBM Plex Mono',monospace; }
      .f-syne    { font-family:'Syne',sans-serif; }

      /* ── Cursor ── */
      #cur-dot {
        width:5px;height:5px;background:${C.cyan};border-radius:50%;
        position:fixed;pointer-events:none;z-index:999999;
        transform:translate(-50%,-50%);
        box-shadow:0 0 10px ${C.cyan},0 0 26px ${C.cyan}55;
      }
      #cur-ring {
        width:34px;height:34px;border:1px solid rgba(0,240,255,0.5);
        border-radius:50%;
        position:fixed;pointer-events:none;z-index:999998;
        transform:translate(-50%,-50%);
        transition:width .28s,height .28s,border-color .28s,background .28s;
      }
      #cur-ring.hot {
        width:64px;height:64px;
        border-color:${C.white};
        background:rgba(0,240,255,0.06);
      }
      #cur-ring.hot::after {
        content:'OPEN';position:absolute;inset:0;
        display:flex;align-items:center;justify-content:center;
        font-family:'IBM Plex Mono',monospace;font-size:7px;
        letter-spacing:.2em;color:${C.white};
      }

      /* ── Three canvas ── */
      #three-wrap { position:fixed;inset:0;z-index:0; }
      #three-wrap canvas { pointer-events:none; }

      /* ── Grid lines overlay ── */
      #gridlines {
        position:fixed;inset:0;pointer-events:none;z-index:1;
        background-image:
          linear-gradient(to right, rgba(0,240,255,0.025) 1px, transparent 1px);
        background-size:calc(100%/6) 100%;
      }

      /* ── Noise & vignette ── */
      #noise {
        position:fixed;inset:0;pointer-events:none;z-index:9997;opacity:0.13;
        background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E");
      }
      #vig {
        position:fixed;inset:0;pointer-events:none;z-index:2;
        background:radial-gradient(ellipse at 50% 50%,transparent 32%,rgba(3,3,9,0.85) 100%);
      }
      #scanlines {
        position:fixed;inset:0;pointer-events:none;z-index:2;opacity:0.04;
        background:repeating-linear-gradient(0deg,transparent,transparent 3px,
          rgba(0,240,255,0.25) 3px,rgba(0,240,255,0.25) 4px);
      }

      #content { position:relative;z-index:10; }

      /* ── Progress ── */
      #prog {
        position:fixed;top:0;left:0;height:2px;
        background:${C.cyan};box-shadow:0 0 12px ${C.cyan};
        z-index:9999;width:0%;
      }

      /* ── NAV ── */
      #nav {
        position:fixed;top:0;left:0;right:0;z-index:1000;
        display:flex;align-items:center;justify-content:space-between;
        padding:26px 48px;
        mix-blend-mode:normal;
        transition:padding .3s;
      }
      #nav.scrolled { padding:16px 48px;background:rgba(3,3,9,0.6);backdrop-filter:blur(20px);border-bottom:1px solid rgba(0,240,255,0.06); }

      .menu-btn {
        display:flex;align-items:center;gap:12px;
        background:none;border:1px solid rgba(0,240,255,0.25);
        color:${C.white};padding:12px 22px;
        font-family:'IBM Plex Mono',monospace;font-size:10px;
        letter-spacing:.3em;text-transform:uppercase;
        transition:background .3s,color .3s,border-color .3s;
      }
      .menu-btn:hover { background:${C.cyan};color:${C.bg};border-color:${C.cyan}; }

      /* ── Fullscreen menu ── */
      #menu-overlay {
        position:fixed;inset:0;z-index:99998;
        background:rgba(3,3,9,0.96);backdrop-filter:blur(30px);
        display:flex;flex-direction:column;justify-content:center;
        padding:0 8vw;
      }
      .menu-link {
        display:flex;align-items:baseline;gap:28px;
        background:none;border:none;text-align:left;
        padding:14px 0;border-bottom:1px solid rgba(0,240,255,0.07);
        width:100%;
        transition:padding-left .35s;
      }
      .menu-link:hover { padding-left:24px; }
      .menu-link:hover .ml-txt { color:${C.cyan};-webkit-text-stroke:0; }
      .ml-num {
        font-family:'IBM Plex Mono',monospace;font-size:10px;
        color:${C.cyan};letter-spacing:.2em;
      }
      .ml-txt {
        font-family:'Unbounded',sans-serif;
        font-size:clamp(34px,6vw,74px);font-weight:900;line-height:1;
        color:transparent;-webkit-text-stroke:1px rgba(242,240,234,0.55);
        letter-spacing:-.01em;text-transform:uppercase;
        transition:color .3s;
      }

      /* ── Side rail ── */
      #side-rail {
        position:fixed;left:22px;top:50%;
        transform:translateY(-50%);
        z-index:1000;display:flex;flex-direction:column;gap:12px;align-items:center;
      }
      .s-dot {
        width:3px;height:3px;border-radius:50%;
        background:${C.muted};
        transition:all .4s;position:relative;
      }
      .s-dot.active {
        background:${C.cyan};height:28px;border-radius:2px;
        box-shadow:0 0 10px ${C.cyan};
      }
      .s-dot-lbl {
        position:absolute;left:16px;top:50%;transform:translateY(-50%);
        font-family:'IBM Plex Mono',monospace;font-size:8px;
        letter-spacing:.2em;text-transform:uppercase;
        color:${C.cyan};white-space:nowrap;opacity:0;transition:opacity .2s;
        pointer-events:none;
      }
      .s-dot.active .s-dot-lbl { opacity:1; }

      /* ── Section ── */
      .sec {
        min-height:100vh;padding:140px 8vw 110px;
        position:relative;display:flex;flex-direction:column;justify-content:center;
      }

      /* ── Chapter header ── */
      .chapter {
        display:flex;align-items:center;gap:18px;margin-bottom:34px;
        font-family:'IBM Plex Mono',monospace;
        font-size:10px;letter-spacing:.32em;text-transform:uppercase;
        color:${C.cyan};
      }
      .chapter::before {
        content:'';display:inline-block;
        width:36px;height:1px;background:${C.cyan};
        box-shadow:0 0 8px ${C.cyan};
      }
      .chapter .ch-glyphs { color:rgba(0,240,255,0.22);letter-spacing:.1em; }

      /* ── Glyph strip (sidewave signature) ── */
      .glyphs {
        font-family:'IBM Plex Mono',monospace;
        font-size:10px;letter-spacing:.14em;line-height:1.9;
        color:rgba(0,240,255,0.16);
        word-break:break-all;user-select:none;
      }

      /* ── Ghost number ── */
      .ghost {
        position:absolute;right:3vw;bottom:-2vw;
        font-family:'Unbounded',sans-serif;font-weight:900;
        font-size:clamp(130px,22vw,300px);line-height:1;
        color:transparent;-webkit-text-stroke:1px rgba(0,240,255,0.045);
        user-select:none;pointer-events:none;z-index:0;
      }

      /* ── Loader ── */
      #loader {
        position:fixed;inset:0;z-index:100000;
        background:${C.bg};
        display:flex;flex-direction:column;align-items:center;justify-content:center;
        transition:opacity .9s ease,visibility .9s ease;
      }
      #loader.out{opacity:0;visibility:hidden;}
      .ld-ring {
        width:120px;height:120px;border-radius:50%;
        border:1px solid rgba(0,240,255,0.15);
        border-top-color:${C.cyan};
        animation:ld-spin 1.4s cubic-bezier(.6,.1,.4,.9) infinite;
        margin-bottom:52px;position:relative;
      }
      .ld-ring::before {
        content:'';position:absolute;inset:16px;border-radius:50%;
        border:1px solid rgba(0,240,255,0.08);
        border-bottom-color:rgba(0,240,255,0.5);
        animation:ld-spin 2.1s linear infinite reverse;
      }
      @keyframes ld-spin{to{transform:rotate(360deg)}}

      /* ── Divider marquee ── */
      .div-line {
        overflow:hidden;white-space:nowrap;padding:16px 0;
        border-top:1px solid rgba(0,240,255,0.05);
        border-bottom:1px solid rgba(0,240,255,0.05);
        position:relative;z-index:10;
      }
      .div-inner{display:inline-flex;animation:marquee-d 30s linear infinite;}
      @keyframes marquee-d{from{transform:translateX(0)}to{transform:translateX(-50%)}}
      .div-item {
        font-family:'IBM Plex Mono',monospace;
        font-size:9px;letter-spacing:.26em;text-transform:uppercase;
        color:rgba(0,240,255,0.22);padding:0 30px;
        display:inline-flex;align-items:center;gap:30px;
      }
      .div-item::after{content:'✦';opacity:.4;font-size:7px;}

      /* ── Skill rows ── */
      .sk-row {
        display:flex;align-items:center;padding:17px 0;
        border-bottom:1px solid rgba(0,240,255,0.06);
        position:relative;overflow:hidden;
        transition:padding .25s;
      }
      .sk-row::before {
        content:'';position:absolute;inset:0;
        background:rgba(0,240,255,0.05);
        transform:translateX(-101%);transition:transform .35s ease;
      }
      .sk-row:hover::before{transform:translateX(0);}
      .sk-row:hover{padding-left:14px;}
      .sk-row:hover .sk-nm{color:${C.cyan};}
      .sk-num{font-family:'IBM Plex Mono',monospace;font-size:9px;color:${C.muted};width:34px;flex-shrink:0;letter-spacing:.1em;}
      .sk-nm{font-family:'Unbounded',sans-serif;font-size:clamp(13px,1.6vw,18px);font-weight:300;color:${C.white};flex:1;transition:color .2s;position:relative;z-index:1;}
      .sk-cat{font-family:'IBM Plex Mono',monospace;font-size:9px;color:${C.muted};letter-spacing:.14em;text-transform:uppercase;position:relative;z-index:1;}
      .sk-bar{width:64px;height:1px;margin-left:22px;background:rgba(0,240,255,0.1);position:relative;z-index:1;flex-shrink:0;}
      .sk-fill{height:100%;background:${C.cyan};box-shadow:0 0 6px ${C.cyan};}

      /* ── Project cards ── */
      .pc {
        position:relative;overflow:hidden;
        border:1px solid rgba(0,240,255,0.08);
        background:rgba(4,4,16,0.5);
        backdrop-filter:blur(14px);
        transition:border-color .4s,transform .5s cubic-bezier(.22,1,.36,1);
      }
      .pc:hover{border-color:rgba(0,240,255,0.35);transform:translateY(-6px);}
      .pc-img {
        width:100%;height:100%;object-fit:cover;display:block;
        transition:transform .9s cubic-bezier(.22,1,.36,1),filter .4s;
        filter:grayscale(60%) brightness(.6);
      }
      .pc:hover .pc-img{transform:scale(1.07);filter:grayscale(0%) brightness(.85);}
      .pc-ov {
        position:absolute;inset:0;
        background:linear-gradient(to top,rgba(3,3,9,0.97) 0%,rgba(3,3,9,0.3) 55%,transparent 100%);
        display:flex;flex-direction:column;justify-content:flex-end;
        padding:30px 26px;
        transform:translateY(6px);transition:transform .4s;
      }
      .pc:hover .pc-ov{transform:translateY(0);}
      .pc-num{font-family:'IBM Plex Mono',monospace;font-size:9px;color:${C.cyan};letter-spacing:.22em;margin-bottom:10px;}
      .pc-title{font-family:'Unbounded',sans-serif;font-size:clamp(19px,2.3vw,28px);font-weight:700;color:${C.white};line-height:.92;margin-bottom:10px;white-space:pre-line;}
      .pc-sub{font-family:'IBM Plex Mono',monospace;font-size:9px;color:rgba(0,240,255,0.5);letter-spacing:.12em;margin-bottom:12px;}
      .pc-desc{font-size:12px;color:rgba(242,240,234,0.55);font-weight:300;line-height:1.8;max-height:0;overflow:hidden;transition:max-height .4s ease,opacity .4s;opacity:0;}
      .pc:hover .pc-desc{max-height:90px;opacity:1;}
      .pc-tags{display:flex;flex-wrap:wrap;gap:5px;margin-top:14px;}
      .pc-tag{font-family:'IBM Plex Mono',monospace;font-size:7px;letter-spacing:.12em;text-transform:uppercase;color:${C.dim};border:1px solid rgba(0,240,255,0.12);padding:4px 10px;transition:border-color .2s,color .2s;}
      .pc:hover .pc-tag{border-color:rgba(0,240,255,0.28);color:rgba(0,240,255,0.6);}

      /* ── Public rows ── */
      .pub {
        display:flex;align-items:center;padding:22px 0;
        border-bottom:1px solid rgba(0,240,255,0.06);
        position:relative;overflow:hidden;
        text-decoration:none;color:inherit;
        transition:padding .25s;
      }
      .pub::before{content:'';position:absolute;bottom:-1px;left:0;width:0;height:1px;background:${C.cyan};box-shadow:0 0 8px ${C.cyan};transition:width .5s ease;}
      .pub:hover::before{width:100%;}
      .pub:hover{padding-left:14px;}
      .pub-num{font-family:'IBM Plex Mono',monospace;font-size:9px;color:${C.muted};width:38px;flex-shrink:0;letter-spacing:.1em;}
      .pub-img{width:64px;height:42px;object-fit:cover;flex-shrink:0;filter:grayscale(80%) brightness(.5);margin-right:20px;transition:filter .3s;}
      .pub:hover .pub-img{filter:grayscale(0%) brightness(.9);}
      .pub-title{font-family:'Unbounded',sans-serif;font-size:clamp(14px,1.9vw,21px);font-weight:400;color:${C.white};flex:1;transition:color .2s;}
      .pub:hover .pub-title{color:${C.cyan};}
      .pub-sub{font-family:'IBM Plex Mono',monospace;font-size:8px;color:${C.dim};letter-spacing:.12em;margin-right:30px;}
      .pub-arr{color:${C.muted};transition:color .2s,transform .2s;}
      .pub:hover .pub-arr{color:${C.cyan};transform:translate(5px,-5px);}

      /* ── CTA ── */
      .cta {
        display:inline-flex;align-items:center;gap:12px;
        padding:18px 42px;background:transparent;
        border:1px solid ${C.cyan};color:${C.cyan};
        font-family:'Unbounded',sans-serif;font-size:11px;font-weight:400;
        letter-spacing:.16em;text-transform:uppercase;
        position:relative;overflow:hidden;transition:color .3s;
      }
      .cta::before{content:'';position:absolute;inset:0;background:${C.cyan};transform:translateX(-101%);transition:transform .35s cubic-bezier(.77,0,.18,1);}
      .cta:hover{color:${C.bg};}
      .cta:hover::before{transform:translateX(0);}
      .cta span,.cta svg{position:relative;z-index:1;}
      .cta-ghost {
        display:inline-flex;align-items:center;gap:12px;
        padding:18px 42px;background:transparent;
        border:1px solid rgba(242,240,234,0.12);color:rgba(242,240,234,0.5);
        font-family:'Unbounded',sans-serif;font-size:11px;
        letter-spacing:.16em;text-transform:uppercase;
        transition:border-color .3s,color .3s;
      }
      .cta-ghost:hover{border-color:rgba(242,240,234,0.35);color:${C.white};}

      /* ── Contact form ── */
      .cf{border-bottom:1px solid rgba(0,240,255,0.1);position:relative;margin-bottom:24px;transition:border-color .3s;}
      .cf:focus-within{border-color:${C.cyan};}
      .cf input,.cf textarea{width:100%;background:transparent;border:none;outline:none;padding:30px 0 12px;font-size:14px;color:${C.white};font-family:'Syne',sans-serif;cursor:none;}
      .cf textarea{resize:none;}
      .cf label{position:absolute;top:18px;left:0;font-family:'IBM Plex Mono',monospace;font-size:9px;letter-spacing:.22em;text-transform:uppercase;color:${C.dim};pointer-events:none;transition:all .2s;}
      .cf input:focus~label,.cf input:not(:placeholder-shown)~label,
      .cf textarea:focus~label,.cf textarea:not(:placeholder-shown)~label{top:5px;font-size:8px;color:${C.cyan};}
      .cf::after{content:'';position:absolute;bottom:-1px;left:0;right:0;height:1px;background:${C.cyan};box-shadow:0 0 8px ${C.cyan};transform:scaleX(0);transition:transform .35s ease;transform-origin:left;}
      .cf:focus-within::after{transform:scaleX(1);}

      /* ── About photo ── */
      .ap-wrap{position:relative;}
      .ap-wrap::before{content:'';position:absolute;top:-12px;right:-12px;width:100%;height:100%;border:1px solid rgba(0,240,255,0.2);z-index:0;}

      @keyframes ping2{0%{transform:scale(1);opacity:1}100%{transform:scale(2.4);opacity:0}}
      .ping2{animation:ping2 2s ease-out infinite;}

      @keyframes sdrop{0%,100%{opacity:.3;transform:translateY(0)}50%{opacity:1;transform:translateY(9px)}}
      .sdrop{animation:sdrop 2.2s ease-in-out infinite;}

      @keyframes blink{0%,49%{opacity:1}50%,100%{opacity:0}}
      .blink{animation:blink 1.1s step-end infinite;}

      /* ── Mobile ── */
      @media(max-width:768px){
        .sec{padding:120px 24px 80px;}
        #nav{padding:18px 24px;}
        #nav.scrolled{padding:14px 24px;}
        #side-rail{display:none;}
        #gridlines{display:none;}
        .about-grid{grid-template-columns:1fr!important;}
        .feat-grid{grid-template-columns:1fr!important;}
        .contact-grid{grid-template-columns:1fr!important;}
      }
    `;
    document.head.appendChild(s);
    return () => { document.head.removeChild(s); document.head.removeChild(link); };
  }, []);
  return null;
};

// ════════════════════════════════════════════════════════════════
// TEXT DECRYPTION (sidewave signature effect)
// ════════════════════════════════════════════════════════════════
const Scramble = ({ text, as: Tag = "span", delay = 0, speed = 28, className = "", style = {} }) => {
  const ref = useRef(null);
  const inV = useInView(ref, { once: true, margin: "-60px" });
  const [out, setOut] = useState(text.replace(/\S/g, () => GLYPHS[Math.floor(Math.random()*GLYPHS.length)]));

  useEffect(() => {
    if (!inV) return;
    let frame = 0;
    let raf;
    const total = text.length;
    const start = performance.now() + delay * 1000;
    const tick = (now) => {
      if (now < start) { raf = requestAnimationFrame(tick); return; }
      frame++;
      const solved = Math.floor(frame * (total / speed) + frame * 0.35);
      let str = "";
      for (let i = 0; i < total; i++) {
        const ch = text[i];
        if (ch === " " || ch === "\n") { str += ch; continue; }
        str += i < solved ? ch : GLYPHS[Math.floor(Math.random()*GLYPHS.length)];
      }
      setOut(str);
      if (solved < total) raf = requestAnimationFrame(tick);
      else setOut(text);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inV, text, delay, speed]);

  return <Tag ref={ref} className={className} style={style}>{out}</Tag>;
};

// Random glyph strip that keeps mutating slowly
const GlyphStrip = ({ length = 90, style = {} }) => {
  const gen = useCallback(
    () => Array.from({ length }, () => GLYPHS[Math.floor(Math.random()*GLYPHS.length)]).join(""),
    [length]
  );
  const [txt, setTxt] = useState(gen);
  useEffect(() => {
    const iv = setInterval(() => setTxt(gen()), 900);
    return () => clearInterval(iv);
  }, [gen]);
  return <div className="glyphs" aria-hidden="true" style={style}>{txt}</div>;
};

// ════════════════════════════════════════════════════════════════
// CURSOR
// ════════════════════════════════════════════════════════════════
const Cursor = () => {
  const dot  = useRef(null);
  const ring = useRef(null);
  const m = useRef({ x:-100, y:-100 });
  const o = useRef({ x:-100, y:-100 });
  const raf = useRef(null);

  useEffect(() => {
    const mv = (e) => {
      m.current = { x:e.clientX, y:e.clientY };
      if (dot.current){ dot.current.style.left=e.clientX+"px"; dot.current.style.top=e.clientY+"px"; }
    };
    window.addEventListener("mousemove", mv);
    const tick = () => {
      o.current.x += (m.current.x - o.current.x) * 0.14;
      o.current.y += (m.current.y - o.current.y) * 0.14;
      if (ring.current){ ring.current.style.left=o.current.x+"px"; ring.current.style.top=o.current.y+"px"; }
      raf.current = requestAnimationFrame(tick);
    };
    tick();
    const on  = (e) => { if (ring.current && e.target.closest("a,button,.pc,.pub,.cta,.cta-ghost,.menu-link")) ring.current.classList.add("hot"); };
    const off = () => { if (ring.current) ring.current.classList.remove("hot"); };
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
      <div id="cur-ring" ref={ring} />
      <div id="cur-dot" ref={dot} />
    </>
  );
};

// ════════════════════════════════════════════════════════════════
// LOADER — sidewave style
// ════════════════════════════════════════════════════════════════
const Loader = ({ onDone }) => {
  const [pct, setPct] = useState(0);
  const [out, setOut] = useState(false);

  useEffect(() => {
    let p = 0;
    const iv = setInterval(() => {
      p += Math.random() * 4 + 0.6;
      if (p >= 100) { p = 100; clearInterval(iv); }
      setPct(Math.floor(p));
    }, 38);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    if (pct === 100) {
      const t = setTimeout(() => { setOut(true); setTimeout(onDone, 900); }, 500);
      return () => clearTimeout(t);
    }
  }, [pct, onDone]);

  return (
    <div id="loader" className={out ? "out" : ""}>
      <div className="ld-ring" />
      <div style={{ textAlign:"center", marginBottom:36 }}>
        <div className="f-display" style={{ fontSize:"clamp(13px,1.6vw,16px)", letterSpacing:".4em", textTransform:"uppercase", color:C.white, marginBottom:12 }}>
          LOADING CONTENT
        </div>
        <div className="f-mono" style={{ fontSize:9, letterSpacing:".2em", textTransform:"uppercase", color:C.dim }}>
          Good things take a few milliseconds<span className="blink" style={{ color:C.cyan }}>_</span>
        </div>
      </div>
      <div style={{ width:"clamp(220px,30vw,380px)" }}>
        <div style={{ height:1, background:"rgba(0,240,255,0.1)", marginBottom:12, position:"relative" }}>
          <div style={{ height:"100%", background:C.cyan, width:`${pct}%`, boxShadow:`0 0 12px ${C.cyan},0 0 28px ${C.cyan}44`, transition:"width .07s linear" }} />
        </div>
        <div style={{ display:"flex", justifyContent:"space-between" }}>
          <span className="f-mono" style={{ fontSize:8, letterSpacing:".24em", color:C.muted, textTransform:"uppercase" }}>ABDIKARIM.DEV // 2025</span>
          <span className="f-mono" style={{ fontSize:8, color:C.cyan, letterSpacing:".1em" }}>{pct}%</span>
        </div>
      </div>
      <GlyphStrip length={60} style={{ position:"absolute", bottom:36, left:"50%", transform:"translateX(-50%)", width:"min(70vw,520px)", textAlign:"center", fontSize:8 }} />
    </div>
  );
};

// ════════════════════════════════════════════════════════════════
// THREE.JS — the star of the show
// ════════════════════════════════════════════════════════════════
const CC3 = new THREE.Color(C.cyan);

// Central morphing core — distorted sphere + wireframe shell + orbit rings
const MorphCore = ({ prog, mouse }) => {
  const grp   = useRef();
  const core  = useRef();
  const wire  = useRef();
  const mat   = useRef();
  const rings = [useRef(), useRef(), useRef()];

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const p = prog.current;

    if (grp.current) {
      // drift right as user scrolls, gentle mouse parallax
      grp.current.position.x += ((0.0 + p * 2.6) + mouse.current.x * 0.35 - grp.current.position.x) * 0.04;
      grp.current.position.y += ((-p * 0.8) + mouse.current.y * 0.25 - grp.current.position.y) * 0.04;
      grp.current.rotation.y = t * 0.12 + p * Math.PI * 1.5;
      grp.current.rotation.x = Math.sin(t * 0.15) * 0.12 + p * 0.6;
      const s = 1 + Math.sin(t * 0.6) * 0.03 - p * 0.25;
      grp.current.scale.setScalar(Math.max(s, 0.55));
    }
    if (mat.current) {
      mat.current.distort = 0.28 + Math.sin(t * 0.5) * 0.08 + p * 0.3;
    }
    if (wire.current) {
      wire.current.rotation.x = -t * 0.09;
      wire.current.rotation.z = t * 0.07;
    }
    rings.forEach((r, i) => {
      if (r.current) {
        r.current.rotation.z = t * (0.05 + i * 0.02) * (i % 2 ? -1 : 1);
        r.current.rotation.x = Math.PI / 2.2 + Math.sin(t * 0.2 + i) * 0.1;
      }
    });
  });

  return (
    <group ref={grp} position={[0, 0, 0]}>
      <Float speed={1.2} floatIntensity={0.4} rotationIntensity={0.15}>
        {/* liquid core */}
        <mesh ref={core}>
          <icosahedronGeometry args={[1.35, 24]} />
          <MeshDistortMaterial
            ref={mat}
            color="#021418"
            emissive={CC3}
            emissiveIntensity={0.22}
            roughness={0.18}
            metalness={0.9}
            distort={0.3}
            speed={1.6}
          />
        </mesh>
        {/* wireframe shell */}
        <mesh ref={wire} scale={1.42}>
          <icosahedronGeometry args={[1.35, 2]} />
          <meshBasicMaterial color={CC3} wireframe transparent opacity={0.09} />
        </mesh>
      </Float>
      {/* orbit rings */}
      {[2.6, 3.3, 4.1].map((r, i) => (
        <mesh key={i} ref={rings[i]} rotation={[Math.PI / 2.2, 0, i]}>
          <torusGeometry args={[r, 0.004, 8, 160]} />
          <meshBasicMaterial color={CC3} transparent opacity={0.22 - i * 0.06} />
        </mesh>
      ))}
      {/* satellites */}
      {[0, 1, 2].map((i) => (
        <Satellite key={i} radius={2.6 + i * 0.75} speed={0.3 + i * 0.12} offset={i * 2.1} />
      ))}
    </group>
  );
};

const Satellite = ({ radius, speed, offset }) => {
  const m = useRef();
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed + offset;
    if (m.current) {
      m.current.position.set(Math.cos(t) * radius, Math.sin(t * 0.6) * 0.4, Math.sin(t) * radius);
    }
  });
  return (
    <mesh ref={m}>
      <sphereGeometry args={[0.045, 10, 10]} />
      <meshBasicMaterial color={CC3} transparent opacity={0.9} />
    </mesh>
  );
};

// Ambient particle field
const ParticleField = ({ count = 220 }) => {
  const pts = useRef();
  const pos = useMemo(
    () => Float32Array.from({ length: count * 3 }, () => (Math.random() - 0.5) * 30),
    [count]
  );
  const spd = useMemo(
    () => Array.from({ length: count }, () => (Math.random() - 0.5) * 0.0045),
    [count]
  );
  useFrame(() => {
    if (!pts.current) return;
    const arr = pts.current.geometry.attributes.position.array;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += spd[i];
      if (arr[i * 3 + 1] > 15) arr[i * 3 + 1] = -15;
      if (arr[i * 3 + 1] < -15) arr[i * 3 + 1] = 15;
    }
    pts.current.geometry.attributes.position.needsUpdate = true;
  });
  return (
    <points ref={pts}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={pos} count={count} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color={CC3} size={0.03} transparent opacity={0.5} sizeAttenuation />
    </points>
  );
};

// Scroll + mouse driven camera
const CameraRig = ({ prog, mouse }) => {
  const { camera } = useThree();
  useFrame(() => {
    const p = prog.current;
    camera.position.x += (Math.sin(p * Math.PI * 1.4) * 1.6 + mouse.current.x * 0.3 - camera.position.x) * 0.03;
    camera.position.y += (-p * 1.8 + 0.2 + mouse.current.y * 0.2 - camera.position.y) * 0.03;
    camera.position.z += (6 - Math.sin(p * Math.PI) * 1.2 - camera.position.z) * 0.03;
    camera.lookAt(Math.sin(p * Math.PI * 0.8) * 0.5, -p * 0.3, 0);
  });
  return null;
};

const ThreeScene = ({ prog, mouse }) => (
  <div id="three-wrap">
    <Canvas dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
      <PerspectiveCamera makeDefault fov={55} position={[0, 0, 6]} />
      <ambientLight intensity={0.12} />
      <pointLight position={[4, 4, 4]} color={CC3} intensity={2.2} />
      <pointLight position={[-4, -2, 2]} color="#0a3a44" intensity={1.4} />
      <Suspense fallback={null}>
        <Stars radius={80} depth={60} count={2200} factor={2.8} fade speed={0.4} />
        <ParticleField count={200} />
        <MorphCore prog={prog} mouse={mouse} />
        <CameraRig prog={prog} mouse={mouse} />
      </Suspense>
    </Canvas>
  </div>
);

// ════════════════════════════════════════════════════════════════
// HELPERS
// ════════════════════════════════════════════════════════════════
const FadeUp = ({ children, delay = 0, x = 0 }) => {
  const ref = useRef(null);
  const inV = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 44, x }}
      animate={inV ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
};

const Div = ({ items }) => (
  <div className="div-line">
    <div className="div-inner">
      {[...items, ...items, ...items, ...items].map((t, i) => (
        <span key={i} className="div-item">{t}</span>
      ))}
    </div>
  </div>
);

const Chapter = ({ num, label }) => (
  <div className="chapter">
    <span>{num} — {label}</span>
    <GlyphStrip length={14} style={{ fontSize: 9, color: "rgba(0,240,255,0.18)" }} />
  </div>
);

// ════════════════════════════════════════════════════════════════
// NAV + FULLSCREEN MENU
// ════════════════════════════════════════════════════════════════
const Nav = ({ scrolled, onMenu }) => (
  <nav id="nav" className={scrolled ? "scrolled" : ""}>
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <div style={{ width: 30, height: 30, border: `1px solid ${C.cyan}`, borderRadius: "50%", overflow: "hidden", flexShrink: 0, boxShadow: `0 0 14px ${C.cyan}44` }}>
        <img src={meImg} alt="Abdikarim" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <span className="f-mono" style={{ fontSize: 10, letterSpacing: ".28em", textTransform: "uppercase", color: C.white }}>
        ABDIKARIM<span style={{ color: C.cyan }}>.DEV</span>
      </span>
    </div>

    <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ position: "relative", width: 6, height: 6 }}>
          <div className="ping2" style={{ position: "absolute", inset: 0, borderRadius: "50%", background: C.cyan, opacity: 0.35 }} />
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: C.cyan, boxShadow: `0 0 8px ${C.cyan}` }} />
        </div>
        <span className="f-mono" style={{ fontSize: 9, letterSpacing: ".18em", textTransform: "uppercase", color: C.dim }}>Available</span>
      </div>
      <button className="menu-btn" onClick={onMenu} aria-label="Open menu">
        <List size={13} weight="bold" /> MENU
      </button>
    </div>
  </nav>
);

const MenuOverlay = ({ open, onClose, goTo }) => (
  <AnimatePresence>
    {open && (
      <motion.div id="menu-overlay"
        initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
        animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
        exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
        transition={{ duration: 0.6, ease: [0.77, 0, 0.18, 1] }}>
        <button onClick={onClose} aria-label="Close menu"
          style={{ position: "absolute", top: 26, right: 48, background: "none", border: `1px solid rgba(0,240,255,0.25)`, color: C.white, padding: "12px 22px", fontFamily: "'IBM Plex Mono',monospace", fontSize: 10, letterSpacing: ".3em", display: "flex", alignItems: "center", gap: 10 }}>
          <X size={13} weight="bold" /> CLOSE
        </button>

        <div className="f-mono" style={{ fontSize: 9, letterSpacing: ".3em", textTransform: "uppercase", color: C.dim, marginBottom: 30 }}>
          NAVIGATION // SELECT DESTINATION
        </div>

        {SECTIONS.map((s, i) => (
          <motion.button key={s} className="menu-link"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => { onClose(); setTimeout(() => goTo(s), 300); }}>
            <span className="ml-num">0{i}</span>
            <span className="ml-txt">{SECTION_LABELS[i]}</span>
          </motion.button>
        ))}

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 44 }}>
          <GlyphStrip length={40} style={{ fontSize: 8, maxWidth: "50%" }} />
          <a href="mailto:abdikarim.dev01@gmail.com" className="f-mono"
            style={{ fontSize: 10, letterSpacing: ".2em", color: C.cyan, textDecoration: "none" }}>
            ABDIKARIM.DEV01@GMAIL.COM
          </a>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);

// ════════════════════════════════════════════════════════════════
// HERO — "ORIGIN"
// ════════════════════════════════════════════════════════════════
const Hero = ({ goTo }) => (
  <section id="home" className="sec" aria-label="Intro">
    <div className="ghost">00</div>
    <div style={{ position: "relative", zIndex: 1, maxWidth: 1000 }}>
      <FadeUp delay={0.1}>
        <div className="chapter">
          <Scramble text="FRONTEND DEVELOPER — REACT · VUE · TYPESCRIPT" delay={0.4} />
        </div>
      </FadeUp>

      {/* Split name */}
      {["ABDI", "KARIM"].map((word, wi) => (
        <div key={wi} style={{ overflow: "hidden", lineHeight: 0.84, marginBottom: wi === 0 ? 2 : 38 }}>
          <motion.div
            initial={{ y: "112%" }} animate={{ y: 0 }}
            transition={{ duration: 1.1, delay: 0.1 + wi * 0.12, ease: [0.22, 1, 0.36, 1] }}>
            <h1 className="f-display" style={{
              fontSize: "clamp(88px,15.5vw,215px)",
              fontWeight: 900,
              color: wi === 0 ? "transparent" : C.cyan,
              WebkitTextStroke: wi === 0 ? `1.5px ${C.white}` : "none",
              textShadow: wi === 1 ? `0 0 90px ${C.cyan}30` : "none",
              letterSpacing: "-.02em",
              margin: 0,
            }}>{word}</h1>
          </motion.div>
        </div>
      ))}

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }}
        style={{ display: "flex", alignItems: "flex-start", gap: 28, marginBottom: 52 }}>
        <div style={{ width: 1, height: 76, flexShrink: 0, marginTop: 2, background: `linear-gradient(to bottom,${C.cyan},transparent)`, boxShadow: `0 0 10px ${C.cyan}44` }} />
        <div>
          <p className="f-mono" style={{ fontSize: "clamp(10px,1.1vw,12px)", letterSpacing: ".22em", textTransform: "uppercase", color: C.dim, marginBottom: 12 }}>
            <Scramble text="FEEL BEFORE YOU SEE" delay={0.9} />
          </p>
          <p style={{ fontSize: 15, fontWeight: 300, color: C.dim, maxWidth: 420, lineHeight: 1.9 }}>
            I build digital products that people actually use — clean code, sharp UI, real results. Turning ideas into fast, responsive web apps.
          </p>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.65 }}
        style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 72 }}>
        <button className="cta" onClick={() => goTo("projects")}>
          <span>View Work</span><ArrowRight size={13} weight="bold" style={{ position: "relative", zIndex: 1 }} />
        </button>
        <button className="cta-ghost" onClick={() => goTo("contact")}>Get In Touch</button>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.8 }}
        style={{ display: "flex", gap: 0, borderTop: `1px solid rgba(0,240,255,0.1)`, paddingTop: 26 }}>
        {[
          { n: "10+", l: "Projects Built" },
          { n: "1+",  l: "Years Exp." },
          { n: "14+", l: "Technologies" },
          { n: "7",   l: "Live Products" },
        ].map((s, i) => (
          <div key={s.l} style={{ flex: 1, paddingRight: 20, borderRight: i < 3 ? `1px solid rgba(0,240,255,0.07)` : "none", marginRight: i < 3 ? 20 : 0 }}>
            <div className="f-display" style={{ fontSize: "clamp(26px,3.5vw,42px)", fontWeight: 700, color: i === 0 ? C.cyan : C.white, lineHeight: 1, textShadow: i === 0 ? `0 0 30px ${C.cyan}44` : "none" }}>{s.n}</div>
            <div className="f-mono" style={{ fontSize: 8, color: C.dim, marginTop: 6, letterSpacing: ".14em", textTransform: "uppercase" }}>{s.l}</div>
          </div>
        ))}
      </motion.div>
    </div>

    <div className="sdrop" style={{ position: "absolute", bottom: 36, left: "8vw", display: "flex", alignItems: "center", gap: 12 }}>
      <div style={{ width: 1, height: 52, background: `linear-gradient(to bottom,transparent,${C.cyan})` }} />
      <span className="f-mono" style={{ fontSize: 8, color: C.dim, letterSpacing: ".24em", textTransform: "uppercase" }}>Scroll to discover</span>
    </div>
  </section>
);

// ════════════════════════════════════════════════════════════════
// ABOUT
// ════════════════════════════════════════════════════════════════
const About = () => (
  <section id="about" className="sec" aria-label="About">
    <div className="ghost">01</div>
    <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6vw", alignItems: "center", position: "relative", zIndex: 1, maxWidth: 1120 }}>
      <FadeUp delay={0} x={-28}>
        <div className="ap-wrap">
          <img src={image} alt="Abdikarim portrait" style={{ width: "100%", display: "block", objectFit: "cover", objectPosition: "top", aspectRatio: "3/4", filter: "grayscale(20%) contrast(1.05)", position: "relative", zIndex: 1 }} />
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, background: C.cyan, boxShadow: `0 0 20px ${C.cyan}`, zIndex: 2 }} />
          <div className="f-mono" style={{ position: "absolute", top: 22, left: 0, background: C.cyan, color: C.bg, padding: "6px 12px", fontSize: 9, letterSpacing: ".18em", textTransform: "uppercase", writingMode: "vertical-rl", transform: "rotate(180deg)", zIndex: 2 }}>
            Frontend Dev — 2024
          </div>
        </div>
      </FadeUp>

      <div>
        <FadeUp delay={0.1}><Chapter num="01" label="ABOUT" /></FadeUp>
        <FadeUp delay={0.18}>
          <h2 className="f-display" style={{ fontSize: "clamp(38px,5vw,68px)", fontWeight: 700, lineHeight: 0.9, marginBottom: 32, color: C.white }}>
            <Scramble text="BEYOND THE" speed={20} /><br />
            <span style={{ color: "transparent", WebkitTextStroke: `1.5px ${C.white}` }}>
              <Scramble text="ORDINARY" speed={20} delay={0.2} />
            </span>
            <span style={{ color: C.cyan, textShadow: `0 0 40px ${C.cyan}44` }}>.</span>
          </h2>
        </FadeUp>
        <FadeUp delay={0.25}>
          <p style={{ fontSize: 15, fontWeight: 300, color: C.dim, lineHeight: 1.95, marginBottom: 18 }}>
            Frontend Developer with 1+ year building{" "}
            <span style={{ color: C.white }}>dashboards, landing pages, and mobile UIs</span>{" "}
            that solve real problems for real clients.
          </p>
        </FadeUp>
        <FadeUp delay={0.31}>
          <p style={{ fontSize: 15, fontWeight: 300, color: C.dim, lineHeight: 1.95, marginBottom: 30 }}>
            Stack: <span style={{ color: C.white }}>React, Vue, TypeScript, Firebase, React Native.</span>{" "}
            I care about the details — spacing, performance, and micro-interactions.
          </p>
        </FadeUp>
        <FadeUp delay={0.35}>
          <GlyphStrip length={70} style={{ marginBottom: 30, fontSize: 9 }} />
        </FadeUp>
        <FadeUp delay={0.4}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", borderTop: `1px solid rgba(0,240,255,0.09)` }}>
            {[{ n: "10+", l: "Projects" }, { n: "1+", l: "Years" }, { n: "14+", l: "Tech" }].map((m, i) => (
              <div key={m.l} style={{ padding: "18px 14px", borderRight: i < 2 ? `1px solid rgba(0,240,255,0.07)` : "none" }}>
                <div className="f-display" style={{ fontSize: 32, fontWeight: 700, color: C.cyan, lineHeight: 1 }}>{m.n}</div>
                <div className="f-mono" style={{ fontSize: 9, color: C.dim, marginTop: 5, letterSpacing: ".14em", textTransform: "uppercase" }}>{m.l}</div>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </div>
  </section>
);

// ════════════════════════════════════════════════════════════════
// SKILLS — "STACK"
// ════════════════════════════════════════════════════════════════
const Skills = () => (
  <section id="skills" className="sec" style={{ background: "rgba(4,4,16,0.55)", backdropFilter: "blur(12px)" }} aria-label="Skills">
    <div className="ghost">02</div>
    <div style={{ position: "relative", zIndex: 1, maxWidth: 880 }}>
      <FadeUp delay={0}><Chapter num="02" label="STACK" /></FadeUp>
      <FadeUp delay={0.08}>
        <h2 className="f-display" style={{ fontSize: "clamp(42px,6vw,78px)", fontWeight: 700, lineHeight: 0.88, marginBottom: 24, color: C.white }}>
          <Scramble text="DRIFTING BETWEEN" speed={22} /><br />
          <span style={{ color: C.cyan, textShadow: `0 0 60px ${C.cyan}28` }}>
            <Scramble text="FREQUENCIES" speed={22} delay={0.2} />
          </span>
        </h2>
      </FadeUp>
      <FadeUp delay={0.13}>
        <div className="f-mono" style={{ fontSize: 10, color: C.cyanD, letterSpacing: ".18em", marginBottom: 40 }}>
          $ ls -la /skills/ --sort=proficiency
        </div>
      </FadeUp>

      <div style={{ borderTop: `1px solid rgba(0,240,255,0.07)` }}>
        {SKILLS.map((s, i) => (
          <motion.div key={i} className="sk-row"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
            <div className="sk-num">{String(i + 1).padStart(2, "0")}</div>
            <div className="sk-nm">{s.name}</div>
            <div className="sk-cat">{s.cat}</div>
            <div className="sk-bar"><div className="sk-fill" style={{ width: `${s.pct}%` }} /></div>
          </motion.div>
        ))}
      </div>
      <FadeUp delay={0.6}>
        <div className="f-mono" style={{ fontSize: 9, color: C.muted, marginTop: 16, letterSpacing: ".14em" }}>
          {`// ${SKILLS.length} technologies · always learning more`}
        </div>
      </FadeUp>
    </div>
  </section>
);

// ════════════════════════════════════════════════════════════════
// PROJECTS — "WORK"
// ════════════════════════════════════════════════════════════════
const Projects = () => (
  <section id="projects" className="sec" style={{ minHeight: "auto", paddingBottom: 120 }} aria-label="Projects">
    <div className="ghost">03</div>
    <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
      <FadeUp delay={0}><Chapter num="03" label="WORK" /></FadeUp>
      <FadeUp delay={0.08}>
        <h2 className="f-display" style={{ fontSize: "clamp(42px,6vw,78px)", fontWeight: 700, lineHeight: 0.88, marginBottom: 24, color: C.white }}>
          <Scramble text="LIMITS" speed={16} />{" "}
          <span style={{ color: "transparent", WebkitTextStroke: `1.5px ${C.white}` }}>
            <Scramble text="NOT" speed={16} delay={0.15} />
          </span>{" "}
          <span style={{ color: C.cyan, textShadow: `0 0 60px ${C.cyan}28` }}>
            <Scramble text="FOUND" speed={16} delay={0.3} />
          </span>
        </h2>
      </FadeUp>
      <FadeUp delay={0.12}>
        <GlyphStrip length={110} style={{ marginBottom: 56, maxWidth: 720 }} />
      </FadeUp>

      {/* Cinematic card grid */}
      <PhotoProvider>
        <div className="feat-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 3, marginBottom: 90 }}>
          {FEATURED.map((p, idx) => (
            <motion.div key={p.id} className="pc"
              style={{ height: idx === 1 ? 520 : 410 }}
              initial={{ opacity: 0, y: 52 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.13, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}>
              <PhotoView src={p.shots[0]}>
                <img src={p.shots[0]} alt={p.title.replace("\n", " ")} className="pc-img" style={{ height: "100%", cursor: "none" }} />
              </PhotoView>
              <div className="pc-ov">
                <div className="pc-num">{p.num} — {p.year}</div>
                <div className="pc-title">{p.title}</div>
                <div className="pc-sub">{p.sub}</div>
                <div className="pc-desc">{p.desc}</div>
                <div className="pc-tags">
                  {p.tags.map(t => <span key={t} className="pc-tag">{t}</span>)}
                </div>
                <div style={{ display: "flex", gap: 4, marginTop: 12 }}>
                  {p.shots.slice(1).map((img, j) => (
                    <PhotoView key={j} src={img}>
                      <img src={img} alt="" style={{ width: 44, height: 32, objectFit: "cover", cursor: "none", opacity: 0.55, border: `1px solid rgba(0,240,255,0.2)`, transition: "opacity .2s" }}
                        onMouseEnter={e => e.currentTarget.style.opacity = "1"}
                        onMouseLeave={e => e.currentTarget.style.opacity = ".55"} />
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
        <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 18 }}>
          <h3 className="f-display" style={{ fontSize: "clamp(16px,2vw,22px)", fontWeight: 400, color: C.dim, letterSpacing: ".08em", whiteSpace: "nowrap" }}>
            PUBLIC WORK
          </h3>
          <div style={{ flex: 1, height: 1, background: `rgba(0,240,255,0.07)` }} />
          <span className="f-mono" style={{ fontSize: 8, color: C.muted, letterSpacing: ".2em" }}>LIVE ON VERCEL</span>
        </div>
      </FadeUp>

      <div style={{ borderTop: `1px solid rgba(0,240,255,0.05)` }}>
        {PUBLIC.map((p, i) => (
          <motion.a key={p.id} href={p.link} target="_blank" rel="noopener noreferrer"
            className="pub"
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.09, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
            <div className="pub-num">{p.num}</div>
            <img src={p.img} alt={p.title} className="pub-img" />
            <div className="pub-title">{p.title}</div>
            <div className="pub-sub">{p.sub}</div>
            <div style={{ display: "flex", gap: 6, marginRight: 24 }}>
              {p.tags.slice(0, 2).map(t => (
                <span key={t} className="f-mono" style={{ fontSize: 8, border: `1px solid rgba(0,240,255,0.1)`, padding: "3px 9px", color: C.dim, letterSpacing: ".08em" }}>{t}</span>
              ))}
            </div>
            <ArrowUpRight size={15} className="pub-arr" />
          </motion.a>
        ))}
      </div>
    </div>
  </section>
);

// ════════════════════════════════════════════════════════════════
// CONTACT — "KEEP IN TOUCH"
// ════════════════════════════════════════════════════════════════
const Contact = ({ formRef, sendEmail }) => (
  <section id="contact" className="sec" style={{ background: "rgba(2,2,12,0.7)", backdropFilter: "blur(20px)" }} aria-label="Contact">
    <div className="ghost">04</div>
    <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "7vw", alignItems: "start", position: "relative", zIndex: 1, maxWidth: 1120 }}>
      <div>
        <FadeUp delay={0}><Chapter num="04" label="CONTACT" /></FadeUp>
        <FadeUp delay={0.1}>
          <h2 className="f-display" style={{ fontSize: "clamp(44px,6.5vw,85px)", fontWeight: 900, lineHeight: 0.85, marginBottom: 26, color: C.white }}>
            <Scramble text="KEEP" speed={12} /><br />
            <span style={{ color: C.cyan, textShadow: `0 0 60px ${C.cyan}44` }}>
              <Scramble text="IN" speed={10} delay={0.15} />
            </span>{" "}
            <span style={{ color: "transparent", WebkitTextStroke: `1.5px ${C.white}` }}>
              <Scramble text="TOUCH" speed={14} delay={0.25} />
            </span>
            <span style={{ color: C.cyan }}>.</span>
          </h2>
        </FadeUp>
        <FadeUp delay={0.2}>
          <p style={{ fontSize: 14, fontWeight: 300, color: C.dim, lineHeight: 1.95, marginBottom: 44 }}>
            Have a project in mind or want to discuss opportunities? I&apos;m always open to interesting projects and collaborations.
          </p>
        </FadeUp>
        <FadeUp delay={0.28}>
          {[
            { icon: <EnvelopeSimple size={15} />, label: "Email", val: "abdikarim.dev01@gmail.com", href: "mailto:abdikarim.dev01@gmail.com" },
            { icon: <GlobeHemisphereEast size={15} />, label: "Status", val: "Open to interesting projects" },
          ].map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, padding: "15px 0", borderBottom: `1px solid rgba(0,240,255,0.06)` }}>
              <div style={{ width: 38, height: 38, border: `1px solid rgba(0,240,255,0.2)`, display: "flex", alignItems: "center", justifyContent: "center", color: C.cyan, flexShrink: 0 }}>{item.icon}</div>
              <div>
                <div className="f-mono" style={{ fontSize: 8, color: C.dim, textTransform: "uppercase", letterSpacing: ".2em", marginBottom: 3 }}>{item.label}</div>
                {item.href
                  ? <a href={item.href} style={{ fontSize: 11, color: C.white, textDecoration: "none", fontFamily: "'IBM Plex Mono',monospace", transition: "color .2s" }}
                      onMouseEnter={e => e.currentTarget.style.color = C.cyan}
                      onMouseLeave={e => e.currentTarget.style.color = C.white}>{item.val}</a>
                  : <span style={{ fontSize: 11, color: C.white, fontFamily: "'IBM Plex Mono',monospace" }}>{item.val}</span>}
              </div>
            </div>
          ))}
        </FadeUp>
        <FadeUp delay={0.36}>
          <div style={{ display: "flex", gap: 1, marginTop: 34, border: `1px solid rgba(0,240,255,0.1)` }}>
            {[
              { href: "https://www.linkedin.com/in/abdikarim-dev-b6a94b388/", icon: <LinkedinLogo size={16} />, label: "LinkedIn" },
              { href: "https://github.com/AbdikarimDev/", icon: <GithubLogo size={16} />, label: "GitHub" },
              { href: "https://x.com/AbdikarimD31284", icon: <TwitterLogo size={16} />, label: "Twitter" },
            ].map((s, i) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "17px 0", color: C.dim, textDecoration: "none", borderRight: i < 2 ? `1px solid rgba(0,240,255,0.07)` : "none", transition: "background .25s,color .25s" }}
                onMouseEnter={e => { e.currentTarget.style.background = C.cyan; e.currentTarget.style.color = C.bg; }}
                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = C.dim; }}>
                {s.icon}
              </a>
            ))}
          </div>
        </FadeUp>
      </div>

      <FadeUp delay={0.2} x={28}>
        <form ref={formRef} onSubmit={sendEmail} style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 22px" }}>
            {[{ name: "from_name", label: "Name", type: "text" }, { name: "from_email", label: "Email", type: "email" }].map(f => (
              <div key={f.name} className="cf">
                <input type={f.type} name={f.name} placeholder=" " required />
                <label>{f.label}</label>
              </div>
            ))}
          </div>
          <div className="cf"><input type="text" name="subject" placeholder=" " required /><label>Subject</label></div>
          <div className="cf"><textarea name="message" rows={5} placeholder=" " required /><label>Message</label></div>
          <button type="submit" className="cta" style={{ width: "100%", justifyContent: "center", marginTop: 8, fontSize: 12 }}>
            <span>Send Message</span><ArrowRight size={13} weight="bold" style={{ position: "relative", zIndex: 1 }} />
          </button>
          <div className="f-mono" style={{ fontSize: 8, color: C.muted, letterSpacing: ".16em", marginTop: 16, textTransform: "uppercase" }}>
            Press send — what you share stays between us
          </div>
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
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollProg = useRef(0);
  const mouse      = useRef({ x: 0, y: 0 });
  const formRef    = useRef();
  const progRef    = useRef(null);
  const lenis      = useRef(null);

  const goTo = useCallback((id) => {
    const el = document.getElementById(id);
    if (el && lenis.current) lenis.current.scrollTo(el, { duration: 1.6 });
    else el?.scrollIntoView({ behavior: "smooth" });
  }, []);

  // normalized mouse for 3D parallax
  useEffect(() => {
    const mv = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", mv);
    return () => window.removeEventListener("mousemove", mv);
  }, []);

  useEffect(() => {
    if (!loaded) return;

    lenis.current = new Lenis({
      duration: 1.8,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    const onScroll = ({ scroll, limit }) => {
      const prog = Math.min(scroll / Math.max(limit, 1), 1);
      scrollProg.current = prog;
      setScrolled(scroll > 60);
      if (progRef.current) progRef.current.style.width = (prog * 100) + "%";
      const off = scroll + window.innerHeight * 0.45;
      let idx = 0;
      SECTIONS.forEach((id, i) => { const el = document.getElementById(id); if (el && el.offsetTop <= off) idx = i; });
      setActive(idx);
    };

    lenis.current.on("scroll", onScroll);
    let rafId;
    const raf = t => { lenis.current?.raf(t); rafId = requestAnimationFrame(raf); };
    rafId = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(rafId); lenis.current?.destroy(); };
  }, [loaded]);

  // lock scroll when menu is open
  useEffect(() => {
    if (menuOpen) lenis.current?.stop();
    else lenis.current?.start();
  }, [menuOpen]);

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs.sendForm("service_xgiqm6j", "template_3ooghfz", formRef.current, "kr4s2Oa78VlQNVqCR")
      .then(() => { toast.success("Message sent!"); formRef.current.reset(); })
      .catch(() => toast.error("Failed to send."));
  };

  return (
    <>
      <G />
      <Cursor />
      <div id="noise" />

      <AnimatePresence>
        {!loaded && <Loader onDone={() => setLoaded(true)} />}
      </AnimatePresence>

      {loaded && (
        <>
          <ThreeScene prog={scrollProg} mouse={mouse} />
          <div id="gridlines" />
          <div id="scanlines" />
          <div id="vig" />
          <div id="prog" ref={progRef} />

          {/* Side rail */}
          <div id="side-rail">
            {SECTIONS.map((s, i) => (
              <div key={s} className={`s-dot${active === i ? " active" : ""}`}
                onClick={() => goTo(s)} title={SECTION_LABELS[i]}>
                <span className="s-dot-lbl">{SECTION_LABELS[i]}</span>
              </div>
            ))}
          </div>

          <Nav scrolled={scrolled} onMenu={() => setMenuOpen(true)} />
          <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} goTo={goTo} />

          <main id="content">
            <Hero goTo={goTo} />
            <Div items={["React", "Vue 3", "TypeScript", "React Native", "Firebase", "Tailwind", "Figma", "Laravel", "Git", "Vite", "Postman", "Pinia"]} />
            <About />
            <Div items={["Frontend", "Mobile", "Backend", "Design", "Build", "Ship", "Deploy", "Craft"]} />
            <Skills />
            <Div items={["Client Dashboard", "DailyTrack", "FreshBowl", "NovaPOS", "TaskFlow", "Moshify", "Whitepace"]} />
            <Projects />
            <Div items={["Let's Talk", "Get In Touch", "Let's Build", "Collaborate"]} />
            <Contact formRef={formRef} sendEmail={sendEmail} />

            <footer style={{ padding: "22px 8vw", display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: `1px solid rgba(0,240,255,0.05)`, background: "rgba(3,3,9,0.9)", backdropFilter: "blur(12px)" }}>
              <span className="f-mono" style={{ fontSize: 9, color: C.dim, letterSpacing: ".12em" }}>
                © {new Date().getFullYear()} <span style={{ color: C.cyan }}>Abdikarim</span>. Built with React &amp; Three.js.
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 4, height: 4, borderRadius: "50%", background: C.cyan, boxShadow: `0 0 8px ${C.cyan}` }} />
                <span className="f-mono" style={{ fontSize: 9, color: C.dim, letterSpacing: ".12em" }}>Frontend Developer</span>
              </div>
            </footer>
          </main>

          <Toaster position="bottom-right" toastOptions={{
            style: { background: "#04040a", color: C.white, border: `1px solid ${C.cyan}`, fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, borderRadius: 0, boxShadow: `0 0 24px ${C.cyan}28` },
          }} />
        </>
      )}
    </>
  );
}

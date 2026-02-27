/**
 * Generates Resume_Sidney_Matos_AI_Engineer.pdf into /public
 * Uses pdfkit for a clean, professional PDF.
 */

import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";

const OUT_DIR = "/vercel/share/v0-project/public";
const OUT_FILE = path.join(OUT_DIR, "Resume_Sidney_Matos_AI_Engineer.pdf");

if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

// ── Colors ────────────────────────────────────────────────────────────────────
const DARK   = "#0A0A0A";
const ELECTRIC = "#00C2D1"; // electric cyan brand color
const WHITE  = "#FFFFFF";
const GRAY   = "#AAAAAA";
const SURFACE = "#141414";

const doc = new PDFDocument({ size: "A4", margin: 0 });
const stream = fs.createWriteStream(OUT_FILE);
doc.pipe(stream);

const W = doc.page.width;   // 595.28
const H = doc.page.height;  // 841.89
const MARGIN = 48;
const COL1 = 185;            // sidebar width
const COL2_X = COL1 + 1;    // main content starts here

// ── SIDEBAR background ────────────────────────────────────────────────────────
doc.rect(0, 0, COL1, H).fill(SURFACE);

// ── MAIN background ───────────────────────────────────────────────────────────
doc.rect(COL1, 0, W - COL1, H).fill(DARK);

// ── HEADER strip ─────────────────────────────────────────────────────────────
doc.rect(0, 0, W, 110).fill("#0D0D0D");

// ── Electric accent line ──────────────────────────────────────────────────────
doc.rect(0, 109, W, 2).fill(ELECTRIC);

// ── NAME ─────────────────────────────────────────────────────────────────────
doc.fillColor(WHITE)
   .font("Helvetica-Bold")
   .fontSize(22)
   .text("SIDNEY MATOS", COL2_X + MARGIN, 28, { width: W - COL2_X - MARGIN });

doc.fillColor(ELECTRIC)
   .font("Helvetica")
   .fontSize(10)
   .text("Senior AI & Full-Stack Engineer", COL2_X + MARGIN, 56, { width: W - COL2_X - MARGIN });

doc.fillColor(GRAY)
   .fontSize(8.5)
   .text("HarvardX CS50 Cybersecurity Certified  |  5+ Years  |  Remote-Ready", COL2_X + MARGIN, 74, { width: W - COL2_X - MARGIN });

// ── SIDEBAR content ───────────────────────────────────────────────────────────
let sy = 128;

function sideSection(title) {
  doc.fillColor(ELECTRIC).font("Helvetica-Bold").fontSize(7.5)
     .text(title.toUpperCase(), 14, sy, { width: COL1 - 20, characterSpacing: 1.2 });
  sy += 14;
  doc.rect(14, sy, COL1 - 28, 0.5).fill(ELECTRIC);
  sy += 8;
}

function sideLine(label, value) {
  if (label) {
    doc.fillColor(GRAY).font("Helvetica-Bold").fontSize(7).text(label, 14, sy, { width: COL1 - 20 });
    sy += 10;
  }
  doc.fillColor(WHITE).font("Helvetica").fontSize(7.5).text(value, 14, sy, { width: COL1 - 20 });
  sy += 13;
}

// Contact
sideSection("Contact");
sideLine("Email", "sidneymatos732@gmail.com");
sideLine("WhatsApp", "+244 933 026 378");
sideLine("GitHub", "github.com/Matosfortisec");
sideLine("LinkedIn", "linkedin.com/in/sidneymatos732");
sideLine("Location", "Luanda, Angola (Remote)");
sy += 6;

// Skills
sideSection("Tech Stack");
const skills = [
  ["AI / Agents", "LangChain, LangGraph\nOpenAI API, Vercel AI SDK\nRAG, AutoGen"],
  ["Frontend", "Next.js 15, React 19\nTypeScript, Tailwind v4\nFramer Motion"],
  ["Backend", "Node.js, Python\nFastAPI, Supabase\nPostgreSQL, Prisma"],
  ["Cloud & Security", "AWS, Vercel, Docker\nAES-256, TLS 1.3\nCI/CD, GitHub Actions"],
];
for (const [label, value] of skills) {
  sideLine(label, value);
  sy += 2;
}
sy += 6;

// Certifications
sideSection("Certifications");
sideLine("", "HarvardX CS50\nCybersecurity — 2024");
sideLine("", "AWS Cloud Practitioner\n2023");
sy += 6;

// Languages
sideSection("Languages");
sideLine("", "Portuguese — Native");
sideLine("", "English — Professional");

// ── MAIN content ──────────────────────────────────────────────────────────────
let my = 128;
const MX = COL2_X + MARGIN;
const MW = W - COL2_X - MARGIN - 20;

function mainSection(title) {
  doc.fillColor(ELECTRIC).font("Helvetica-Bold").fontSize(8)
     .text(title.toUpperCase(), MX, my, { width: MW, characterSpacing: 1.2 });
  my += 13;
  doc.rect(MX, my, MW, 0.5).fill(ELECTRIC);
  my += 8;
}

function mainEntry(title, subtitle, date, bullets) {
  doc.fillColor(WHITE).font("Helvetica-Bold").fontSize(9.5).text(title, MX, my, { width: MW - 60 });
  if (date) {
    doc.fillColor(GRAY).font("Helvetica").fontSize(7.5)
       .text(date, MX, my, { width: MW, align: "right" });
  }
  my += 13;
  if (subtitle) {
    doc.fillColor(ELECTRIC).font("Helvetica").fontSize(8).text(subtitle, MX, my, { width: MW });
    my += 12;
  }
  for (const b of bullets) {
    doc.fillColor(GRAY).font("Helvetica").fontSize(8)
       .text(`• ${b}`, MX + 6, my, { width: MW - 6 });
    my += 11;
  }
  my += 6;
}

// Summary
mainSection("Profile");
doc.fillColor(GRAY).font("Helvetica").fontSize(8.5)
   .text(
     "Senior Full-Stack Developer specialising in Autonomous AI Agents and Secure Cloud Architectures. " +
     "Delivered production systems across Angola, Portugal, and remote international contracts. " +
     "HarvardX Cybersecurity Certified. Proven track record raising revenue and cutting operational costs " +
     "through AI-powered automation.",
     MX, my, { width: MW }
   );
my += doc.heightOfString(
  "Senior Full-Stack Developer specialising in Autonomous AI Agents and Secure Cloud Architectures. " +
  "Delivered production systems across Angola, Portugal, and remote international contracts. " +
  "HarvardX Cybersecurity Certified. Proven track record raising revenue and cutting operational costs " +
  "through AI-powered automation.",
  { width: MW }
) + 14;

// Experience
mainSection("Selected Projects");

mainEntry(
  "AI Prospecting Engine",
  "Autonomous LinkedIn Lead Generation — Remote Contract",
  "2024",
  [
    "Built autonomous agent (LangGraph + GPT-4) to scrape leads & write personalised outreach copy.",
    "Increased client conversion rate by 40% within 60 days of deployment.",
    "Stack: Python, LangChain, OpenAI API, Supabase, Next.js 15.",
  ]
);

mainEntry(
  "Nozai Finance Platform",
  "Multi-tenant SaaS Accounting — Nozai Tech",
  "2023–2024",
  [
    "Full-stack SaaS with role-based access, real-time dashboards, and automated invoicing.",
    "1,200+ active users across the CPLP region.",
    "Stack: Next.js 15, Supabase, TypeScript, Tailwind CSS v4.",
  ]
);

mainEntry(
  "ENDIAMA / ADPP ERP",
  "Enterprise Resource Planning — National Enterprise",
  "2022–2023",
  [
    "Architected and delivered full ERP system for two major Angolan organisations.",
    "Reduced manual reporting overhead by 70%; automated payroll, stock & HR modules.",
    "Stack: Node.js, PostgreSQL, React, Docker, AWS.",
  ]
);

mainEntry(
  "FarmaFacil",
  "Pharmacy Management System — Angola",
  "2022",
  [
    "Inventory, sales, and supplier management for a network of pharmacies.",
    "Offline-first PWA with sync on reconnect.",
  ]
);

// Education
mainSection("Education");
mainEntry(
  "Computer Science",
  "Instituto Superior Politecnico (ISP) — Luanda, Angola",
  "2018–2022",
  ["Graduated with distinction. Final project: AI-assisted student performance predictor."]
);

// Portfolio link
doc.fillColor(GRAY).font("Helvetica").fontSize(8)
   .text("Portfolio: ", MX, my, { continued: true })
   .fillColor(ELECTRIC)
   .text("sidneymatos.dev", MX + 42, my);

// ── Finalize ──────────────────────────────────────────────────────────────────
doc.end();

stream.on("finish", () => {
  const size = fs.statSync(OUT_FILE).size;
  console.log(`[v0] PDF written → ${OUT_FILE}`);
  console.log(`[v0] File size   → ${(size / 1024).toFixed(1)} KB`);
});

stream.on("error", (err) => {
  console.error("[v0] Stream error:", err.message);
});

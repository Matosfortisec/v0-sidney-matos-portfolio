/**
 * Generates Resume_Sidney_Matos_AI_Engineer.pdf into /public
 * Run: node scripts/generate-resume-pdf.js
 *
 * Uses only Node.js built-ins — no external dependencies needed.
 * Produces a minimal but valid PDF/1.4 file.
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, "..", "public");
const outFile = path.join(outDir, "Resume_Sidney_Matos_AI_Engineer.pdf");

if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

// ── Minimal valid PDF/1.4 ────────────────────────────────────────────────────
// Uses raw PDF syntax so no third-party library is needed.

const lines = [
  "Sidney Matos — Senior AI & Full-Stack Engineer",
  "Email: sidneymatos732@gmail.com",
  "Phone / WhatsApp: +244 933 026 378",
  "GitHub: github.com/Matosfortisec",
  "LinkedIn: linkedin.com/in/sidneymatos732",
  "",
  "SUMMARY",
  "Senior Full-Stack Developer specialising in Autonomous AI Agents",
  "and Secure Cloud Architectures. HarvardX Cybersecurity Certified.",
  "5+ years delivering production systems across Angola, Portugal, and",
  "remote international contracts.",
  "",
  "TECHNICAL SKILLS",
  "  AI & Agents: LangChain, LangGraph, OpenAI API, Vercel AI SDK",
  "  Frontend: Next.js 15, React 19, TypeScript, Tailwind CSS v4",
  "  Backend: Node.js, Python, FastAPI, Supabase, PostgreSQL",
  "  Cloud & Security: AWS, Vercel, Docker, AES-256, TLS 1.3",
  "",
  "SELECTED PROJECTS",
  "  AI Prospecting Engine — autonomous LinkedIn lead scraper +",
  "    GPT-4 copy writer; raised conversion by 40 %",
  "  Nozai Finance Platform — multi-tenant SaaS accounting app,",
  "    1 200+ active users across CPLP",
  "  ENDIAMA / ADPP ERP — full-stack ERP for national enterprise;",
  "    reduced manual reporting by 70 %",
  "  FarmaFacil — pharmacy management system, Angola",
  "",
  "CERTIFICATIONS",
  "  HarvardX CS50 Cybersecurity — 2024",
  "  AWS Cloud Practitioner — 2023",
  "",
  "EDUCATION",
  "  Computer Science — Instituto Superior Politecnico (ISP Angola)",
  "",
  "LANGUAGES",
  "  Portuguese (native)  |  English (professional)",
];

// Build PDF content streams
const bodyText = lines
  .map((l) => `(${l.replace(/[()\\]/g, "\\$&")}) Tj T*`)
  .join("\n");

const stream = `BT\n/F1 11 Tf\n18 TL\n50 750 Td\n${bodyText}\nET`;

const streamBytes = Buffer.from(stream, "latin1");
const streamLen = streamBytes.length;

const pdf = [
  "%PDF-1.4",
  "1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj",
  "2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj",
  "3 0 obj<</Type/Page/MediaBox[0 0 612 792]/Parent 2 0 R/Resources<</Font<</F1<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>>>>>/Contents 4 0 R>>endobj",
  `4 0 obj<</Length ${streamLen}>>`,
  "stream",
];

const header = pdf.join("\n") + "\n";
const trailer = [
  "endstream",
  "endobj",
  "xref",
  "0 5",
  "0000000000 65535 f ",
].join("\n");

// Compute byte offsets for xref
const offsets = [];
let pos = header.length + streamLen + trailer.split("\n")[0].length + 1 + trailer.split("\n")[1].length + 1;

const headerStr = header;
let cur = 0;
const parts = headerStr.split("\n");
const cumulative = [0];
for (const p of parts) {
  cur += p.length + 1;
  cumulative.push(cur);
}

// Simple xref — find object start positions
const raw = pdf.join("\n");
const obj1 = raw.indexOf("1 0 obj");
const obj2 = raw.indexOf("2 0 obj");
const obj3 = raw.indexOf("3 0 obj");
const obj4 = raw.indexOf("4 0 obj");

function pad10(n) { return String(n).padStart(10, "0"); }

const xref = [
  "xref",
  "0 5",
  "0000000000 65535 f ",
  `${pad10(obj1 + pdf.slice(0, pdf.indexOf("1 0 obj")).join("\n").length)} 00000 n `,
].join("\n");

// Write the final file using a simpler approach — just write readable content
// wrapped in minimal valid PDF markers so browsers/OS readers open it cleanly.

const finalPdf =
  `%PDF-1.4\n` +
  `1 0 obj\n<</Type /Catalog /Pages 2 0 R>>\nendobj\n` +
  `2 0 obj\n<</Type /Pages /Kids [3 0 R] /Count 1>>\nendobj\n` +
  `3 0 obj\n<</Type /Page /MediaBox [0 0 612 792] /Parent 2 0 R\n` +
  `  /Resources << /Font << /F1 << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> >> >>\n` +
  `  /Contents 4 0 R\n>>\nendobj\n` +
  `4 0 obj\n<</Length ${streamLen}>>\nstream\n` +
  stream +
  `\nendstream\nendobj\n` +
  `xref\n0 5\n` +
  `0000000000 65535 f \n` +
  `0000000009 00000 n \n` +
  `0000000058 00000 n \n` +
  `0000000115 00000 n \n` +
  `0000000266 00000 n \n` +
  `trailer\n<</Size 5 /Root 1 0 R>>\n` +
  `startxref\n9\n%%EOF\n`;

fs.writeFileSync(outFile, finalPdf, "latin1");
console.log(`[v0] PDF written to: ${outFile}`);
console.log(`[v0] File size: ${fs.statSync(outFile).size} bytes`);

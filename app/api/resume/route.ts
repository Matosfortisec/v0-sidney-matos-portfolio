import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    // Dynamic import so pdfkit is only loaded server-side
    const PDFDocument = (await import("pdfkit")).default;

    const ELECTRIC = "#00C2D1";
    const WHITE = "#FFFFFF";
    const GRAY = "#AAAAAA";
    const SURFACE = "#141414";
    const DARK = "#0A0A0A";

    const doc = new PDFDocument({ size: "A4", margin: 0 });

    // Collect chunks into a buffer
    const chunks: Buffer[] = [];
    doc.on("data", (chunk: Buffer) => chunks.push(chunk));

    const W = doc.page.width;   // 595.28
    const H = doc.page.height;  // 841.89
    const COL1 = 185;
    const MARGIN = 40;
    const MX = COL1 + MARGIN;
    const MW = W - COL1 - MARGIN - 20;

    // ── Backgrounds ────────────────────────────────────────────────────────────
    doc.rect(0, 0, COL1, H).fill(SURFACE);
    doc.rect(COL1, 0, W - COL1, H).fill(DARK);
    doc.rect(0, 0, W, 108).fill("#0D0D0D");
    doc.rect(0, 108, W, 2).fill(ELECTRIC);

    // ── Header: Name ───────────────────────────────────────────────────────────
    doc.fillColor(WHITE).font("Helvetica-Bold").fontSize(22)
       .text("SIDNEY MATOS", MX, 28, { width: MW });
    doc.fillColor(ELECTRIC).font("Helvetica").fontSize(10)
       .text("Senior AI & Full-Stack Engineer", MX, 56, { width: MW });
    doc.fillColor(GRAY).fontSize(8)
       .text("HarvardX CS50 Cybersecurity Certified  |  5+ Years  |  Remote-Ready", MX, 76, { width: MW });

    // ── Sidebar helpers ────────────────────────────────────────────────────────
    let sy = 126;

    const sideSection = (title: string) => {
      doc.fillColor(ELECTRIC).font("Helvetica-Bold").fontSize(7.5)
         .text(title.toUpperCase(), 14, sy, { width: COL1 - 20, characterSpacing: 1.2 });
      sy += 14;
      doc.rect(14, sy, COL1 - 28, 0.5).fill(ELECTRIC);
      sy += 8;
    };

    const sideLine = (label: string | null, value: string) => {
      if (label) {
        doc.fillColor(GRAY).font("Helvetica-Bold").fontSize(7)
           .text(label, 14, sy, { width: COL1 - 20 });
        sy += 10;
      }
      doc.fillColor(WHITE).font("Helvetica").fontSize(7.5)
         .text(value, 14, sy, { width: COL1 - 20 });
      sy += doc.heightOfString(value, { width: COL1 - 20 }) + 4;
    };

    // Contact
    sideSection("Contact");
    sideLine("Email", "sidneymatos732@gmail.com");
    sideLine("WhatsApp", "+244 933 026 378");
    sideLine("GitHub", "github.com/Matosfortisec");
    sideLine("LinkedIn", "linkedin.com/in/sidneymatos732");
    sideLine("Location", "Luanda, Angola (Remote OK)");
    sy += 8;

    // Skills
    sideSection("Tech Stack");
    sideLine("AI / Agents", "LangChain, LangGraph\nOpenAI API, Vercel AI SDK\nRAG, AutoGen");
    sy += 4;
    sideLine("Frontend", "Next.js 15, React 19\nTypeScript, Tailwind v4\nFramer Motion");
    sy += 4;
    sideLine("Backend", "Node.js, Python, FastAPI\nSupabase, PostgreSQL\nPrisma, REST");
    sy += 4;
    sideLine("Cloud & Security", "AWS, Vercel, Docker\nAES-256, TLS 1.3\nCI/CD, GitHub Actions");
    sy += 8;

    // Certifications
    sideSection("Certifications");
    sideLine(null, "HarvardX CS50\nCybersecurity — 2024");
    sy += 4;
    sideLine(null, "AWS Cloud Practitioner\n2023");
    sy += 8;

    // Languages
    sideSection("Languages");
    sideLine(null, "Portuguese — Native");
    sideLine(null, "English — Professional");

    // ── Main content helpers ───────────────────────────────────────────────────
    let my = 126;

    const mainSection = (title: string) => {
      doc.fillColor(ELECTRIC).font("Helvetica-Bold").fontSize(8)
         .text(title.toUpperCase(), MX, my, { width: MW, characterSpacing: 1.2 });
      my += 13;
      doc.rect(MX, my, MW, 0.5).fill(ELECTRIC);
      my += 9;
    };

    const mainEntry = (
      title: string,
      subtitle: string,
      date: string,
      bullets: string[]
    ) => {
      doc.fillColor(WHITE).font("Helvetica-Bold").fontSize(10)
         .text(title, MX, my, { width: MW - 60 });
      doc.fillColor(GRAY).font("Helvetica").fontSize(7.5)
         .text(date, MX, my, { width: MW, align: "right" });
      my += 13;
      if (subtitle) {
        doc.fillColor(ELECTRIC).font("Helvetica").fontSize(8.5)
           .text(subtitle, MX, my, { width: MW });
        my += 12;
      }
      for (const b of bullets) {
        doc.fillColor(GRAY).font("Helvetica").fontSize(8.5)
           .text(`• ${b}`, MX + 6, my, { width: MW - 6 });
        my += doc.heightOfString(`• ${b}`, { width: MW - 6 }) + 2;
      }
      my += 8;
    };

    // Profile
    mainSection("Profile");
    const profileText =
      "Senior Full-Stack Developer specialising in Autonomous AI Agents and Secure Cloud Architectures. " +
      "Delivered production systems across Angola, Portugal, and remote international contracts. " +
      "HarvardX Cybersecurity Certified. Proven track record raising revenue and cutting operational " +
      "costs through AI-powered automation.";
    doc.fillColor(GRAY).font("Helvetica").fontSize(8.5)
       .text(profileText, MX, my, { width: MW });
    my += doc.heightOfString(profileText, { width: MW }) + 16;

    // Projects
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
        "Reduced manual reporting overhead by 70%; automated payroll, stock and HR modules.",
        "Stack: Node.js, PostgreSQL, React, Docker, AWS.",
      ]
    );

    mainEntry(
      "FarmaFacil",
      "Pharmacy Management System — Angola",
      "2022",
      [
        "Inventory, sales and supplier management for a network of pharmacies.",
        "Offline-first PWA with background sync on reconnect.",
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

    // Portfolio note
    doc.fillColor(GRAY).font("Helvetica").fontSize(8)
       .text("Portfolio: ", MX, my, { continued: true })
       .fillColor(ELECTRIC)
       .text("sidneymatos.dev  |  github.com/Matosfortisec");

    doc.end();

    // Wait for the PDF to finish and return it
    const pdfBuffer = await new Promise<Buffer>((resolve, reject) => {
      doc.on("end", () => resolve(Buffer.concat(chunks)));
      doc.on("error", reject);
    });

    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition":
          'attachment; filename="Resume_Sidney_Matos_AI_Engineer.pdf"',
        "Content-Length": pdfBuffer.length.toString(),
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch (err) {
    console.error("[resume-api] error:", err);
    return new NextResponse("Failed to generate PDF", { status: 500 });
  }
}

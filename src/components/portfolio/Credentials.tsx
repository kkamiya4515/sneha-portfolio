import { AnimatePresence, motion } from "framer-motion";
import { Award, ChevronLeft, ChevronRight, Download, ExternalLink, ZoomIn, ZoomOut, Linkedin } from "lucide-react";
import { useState } from "react";
import { certCategories, certificates } from "@/content/portfolio";
import { Modal, Placeholder, Reveal, SectionHeading } from "./primitives";

export function Credentials() {
  const [cat, setCat] = useState<(typeof certCategories)[number]>("All Credentials");
  const [idx, setIdx] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);
  const list = cat === "All Credentials" ? certificates : certificates.filter((c) => c.category === cat);
  const cur = idx === null ? undefined : list[idx];
  const go = (d: number) => { if (idx === null) return; setZoom(1); setIdx((idx + d + list.length) % list.length); };

  return (
    <section id="credentials" className="py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading eyebrow="Continuous professional development" title="Always learning. Always evolving." />
        <div className="mb-12 flex gap-2 overflow-x-auto pb-2" role="tablist">
          {certCategories.map((c) => (
            <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)} className={`relative shrink-0 px-4 py-2 text-sm whitespace-nowrap transition-colors ${cat === c ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
              {c}
              {cat === c && <motion.span layoutId="cert-tab" className="absolute inset-x-4 bottom-0 h-px bg-accent" />}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={cat} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {cat === "Projects" ? (
  <div className="space-y-8">
              
              
  <div className="overflow-hidden rounded-2xl border border-[#B69B65]/30 bg-white shadow-sm">

    <div className="bg-[#14243C] p-6 md:p-8 text-white">
      <p className="mb-3 text-xs uppercase tracking-widest text-[#B69B65]">
        Academic Research Project
      </p>
      <h3 className="font-serif text-2xl md:text-3xl">
        Strategic and Consumer Behaviour Drivers Behind PhonePe's Dominance in the UPI Market
      </h3>
      <p className="mt-3 text-sm text-white/70">
        Mittal School of Business · Lovely Professional University
      </p>
    </div>

    <div className="space-y-8 p-6 md:p-8">

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          ["17", "Survey Respondents"],
          ["76.5%", "Prefer Ease of Use"],
          ["~51%", "2025 Top-5 App Volume Share"],
          ["43", "Report Pages"],
        ].map(([value, label]) => (
          <div key={label} className="rounded-xl border border-[#B69B65]/30 bg-[#F8F7F4] p-4 text-center">
            <h4 className="text-2xl font-bold text-[#14243C]">
              {value}
            </h4>
            <p className="mt-2 text-xs text-gray-600">
              {label}
            </p>
          </div>
        ))}
      </div>

      <div>
        <h4 className="mb-4 font-serif text-xl text-[#14243C]">
          Project Details
        </h4>

        <div className="overflow-hidden rounded-lg border">
          {[
            ["Course", "Research Methodology"],
            ["Course Code", "QTTM509"],
            ["Project Type", "Group Research Project"],
            ["Institution", "Mittal School of Business, LPU"],
            ["Faculty", "Dr. Pooja Kansra & Dr. Sakshi"],
            ["Authors", "Sneha Malhotra, Shiv Shankar Tripathy & Rahul Kumar"],
            ["Data Period", "2022–2026"],
          ].map(([label, value]) => (
            <div key={label} className="grid grid-cols-2 border-b last:border-b-0">
              <div className="bg-[#F8F7F4] p-3 text-sm font-medium text-[#14243C]">
                {label}
              </div>
              <div className="p-3 text-sm text-gray-600">
                {value}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-3 font-serif text-xl text-[#14243C]">
          Research Overview
        </h4>
        <p className="text-sm leading-relaxed text-gray-600">
          This research examines the strategic and consumer
          behaviour factors behind PhonePe's leadership in
          India's UPI market. It explores consumer trust,
          merchant acceptance, convenience, cashback incentives,
          emerging competition and regulatory challenges.
        </p>
      </div>

      <div>
        <h4 className="mb-3 font-serif text-xl text-[#14243C]">
          Research Methodology
        </h4>

        <div className="flex flex-wrap gap-2">
          {[
            "Primary Survey",
            "Secondary Data Analysis",
            "Hypothesis Testing",
            "Correlation Analysis",
            "Regression Analysis",
            "Forecasting",
            "Index Numbers",
            "Microsoft Excel",
          ].map((skill) => (
            <span key={skill} className="rounded-full border border-[#B69B65]/40 bg-[#F8F7F4] px-4 py-2 text-xs text-[#14243C]">
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-3 font-serif text-xl text-[#14243C]">
          Key Findings
        </h4>

        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-gray-600">
          <li>76.5% of surveyed respondents identified ease of use as their primary reason for choosing a UPI application.</li>
          <li>Merchant acceptance was rated significantly higher than cashback.</li>
          <li>Trust and cashback influence showed almost no correlation (r = 0.04).</li>
          <li>Competition and regulatory restrictions were identified as strategic challenges.</li>
        </ul>
      </div>

      <div className="rounded-xl bg-[#F8F7F4] p-5">
        <h4 className="mb-2 font-serif text-xl text-[#14243C]">
          Conclusion
        </h4>
        <p className="text-sm leading-relaxed text-gray-600">
          The study suggests that convenience and merchant
          acceptance are important drivers of UPI preference
          beyond promotional incentives. The findings are
          exploratory because the primary survey included
          only 17 respondents.
        </p>
      </div>

      <a
        href="/projects/PhonePe%20Full%20Report.doc"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-lg bg-[#14243C] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#B69B65]"
      >
        <ExternalLink className="h-4 w-4" />
        View Full Project Report
      </a>

    </div>
  </div>

  <div className="overflow-hidden rounded-2xl border border-[#B69B65]/30 bg-white shadow-sm">
    <div className="bg-[#14243C] p-6 text-white md:p-8">
      <p className="mb-3 text-xs uppercase tracking-widest text-[#B69B65]">Marketing &amp; Entrepreneurship Project</p>
      <h3 className="font-serif text-3xl">Chunky Charm</h3>
      <p className="mt-2 text-sm text-white/70">A little piece of you — FIND YOURS</p>
    </div>
    <div className="space-y-8 p-6 md:p-8">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[["₹25,767", "Revenue Generated"], ["137", "Customers Reached"], ["163", "Units Sold"]].map(([value, label]) => (
          <div key={label} className="rounded-xl border border-[#B69B65]/30 bg-[#F8F7F4] p-4 text-center">
            <h4 className="text-xl font-bold text-[#14243C]">{value}</h4>
            <p className="mt-2 text-xs text-gray-600">{label}</p>
          </div>
        ))}
      </div>
      <p className="text-xs text-gray-600">Figures as reported in the project presentation.</p>
      <div>
        <h4 className="mb-4 font-serif text-xl text-[#14243C]">Project Details</h4>
        <div className="overflow-hidden rounded-lg border">
          {[["Project", "Brand the Unbranded"], ["Course Code", "MKTM503"], ["Institution", "Mittal School of Business, LPU"], ["Project Type", "Group Business Project"], ["Team Members", "Sneha Malhotra, Harneet Kaur, Prashant Tiwari & Aarchi"], ["Target Audience", "College Students"], ["Sales Channels", "Campus, Hostels & Instagram"]].map(([label, value]) => (
            <div key={label} className="grid grid-cols-2 border-b last:border-b-0">
              <div className="bg-[#F8F7F4] p-3 text-sm font-medium text-[#14243C]">{label}</div>
              <div className="p-3 text-sm text-gray-600">{value}</div>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h4 className="mb-3 font-serif text-xl text-[#14243C]">Business Overview</h4>
        <p className="text-sm leading-relaxed text-gray-600">Chunky Charm is a student-focused accessories and gifting brand offering affordable, customisable charms. The project explores product branding, customer segmentation, pricing strategies and direct selling within the university community.</p>
      </div>
      {([["Product Range", ["Small Charms", "Bead Charms", "Crochet Charms", "3D Stick Charms", "Customisable Hampers"]], ["Skills Demonstrated", ["Brand Management", "STP Analysis", "Market Research", "Pricing Strategy", "Financial Tracking", "Microsoft Excel", "Direct Selling", "Entrepreneurship"]]] as [string, string[]][]).map(([heading, items]) => (
        <div key={String(heading)}>
          <h4 className="mb-3 font-serif text-xl text-[#14243C]">{heading}</h4>
          <div className="flex flex-wrap gap-2">
            {(items as string[]).map((item) => <span key={item} className="rounded-full border border-[#B69B65]/40 bg-[#F8F7F4] px-4 py-2 text-xs text-[#14243C]">{item}</span>)}
          </div>
        </div>
      ))}
      <div className="flex flex-wrap gap-3">
        <a href="/projects/Chunky%20Charms%20ppt%20final.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-[#14243C] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#B69B65]"><ExternalLink className="h-4 w-4" />View Presentation</a>
        <a href="/projects/Chunky%20Charms%20Financial%20tracker.xlsx" download className="inline-flex items-center gap-2 rounded-lg border border-[#14243C] px-6 py-3 text-sm font-medium text-[#14243C] transition hover:bg-[#F8F7F4]"><Download className="h-4 w-4" />Download Financial Tracker</a>
      </div>
    </div>
  </div>

  </div>
) : cat === "Reports" ? (
              
  <Reveal className="overflow-hidden border border-border">

    <div className="bg-[#14243C] p-8 md:p-12">
      <Award className="h-10 w-10 text-[#B69B65]" />

      <p className="mt-5 text-xs uppercase tracking-[0.2em] text-[#B69B65]">
        Academic Research Report
      </p>

      <h3 className="mt-4 font-display text-3xl text-white">
        Sources of Finance and Capital Structure
      </h3>

      <p className="mt-3 text-white/70">
        A Five-Year Comparative Analysis of Nykaa
        and Selected Industry Peers
      </p>
    </div>

    <div className="p-8">

      <table className="w-full border-collapse text-sm">
        <tbody>
          {[
            ["Authors", "Sneha Malhotra, Aarchi Vaish and Ayush Gupta"],
            ["University", "Lovely Professional University"],
            ["Subject", "Corporate Finance-I"],
            ["Course Code", "FINM542"],
            ["Faculty", "Dr. Tajinder Jassal"],
            ["Submission", "23 September 2026"],
            ["Study Period", "FY2020–21 to FY2024–25"],
            ["Methodology", "Descriptive and Comparative Analysis"],
            ["Software", "Microsoft Excel"],
          ].map(([label, value]) => (
            <tr key={label} className="border-b border-border">
              <td className="py-3 pr-4 font-semibold">
                {label}
              </td>
              <td className="py-3 text-muted-foreground">
                {value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h4 className="mt-8 font-display text-2xl">
        Research Overview
      </h4>

      <p className="mt-4 leading-relaxed text-muted-foreground">
        This research examines Nykaa's financing sources,
        capital structure, profitability and financial leverage
        over five financial years. It compares Nykaa with
        Honasa Consumer, Trent and Brainbees Solutions
        (FirstCry).
      </p>

      <h4 className="mt-8 font-display text-2xl">
        Key Research Findings
      </h4>

      <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          ["Gross Debt", "₹961.36 Cr"],
          ["Total Equity", "₹1,301.28 Cr"],
          ["Net Debt", "₹836.42 Cr"],
          ["Net Gearing", "0.64×"],
        ].map(([label, value]) => (
          <div key={label} className="border border-border p-5">
            <p className="text-xs text-muted-foreground">
              {label}
            </p>
            <p className="mt-2 font-display text-2xl text-accent">
              {value}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-3 text-xs text-muted-foreground">
        Financial figures for FY2024–25, as reported in the study.
      </p>

      <h4 className="mt-8 font-display text-2xl">
        Conclusion
      </h4>

      <p className="mt-4 leading-relaxed text-muted-foreground">
        The study identifies an increasing reliance on debt
        financing while equity remains a significant source
        of capital. It highlights the importance of balancing
        financial leverage, liquidity and sustainable growth.
      </p>

      <a
        href="/reports/report.docx"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex items-center gap-3 bg-[#14243C] px-6 py-3 text-sm text-white transition-colors hover:bg-[#B69B65]"
      >
        <ExternalLink className="h-4 w-4" />
        Open Full Research Report
      </a>

    </div>
  </Reveal>
) : cat === "Finance" ? (
  <Reveal className="overflow-hidden border border-border">
    <div className="grid md:grid-cols-2">

      <div className="flex items-center justify-center bg-muted p-6">
        <a
  href="/finance/finance.jpeg"
  target="_blank"
  rel="noopener noreferrer"
  className="group relative block w-full cursor-zoom-in"
>
  <img
    src="/finance/finance.jpeg"
    alt="Finance Research Publication"
    className="max-h-[450px] w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
  />

  <span className="absolute bottom-4 right-4 flex items-center gap-2 rounded-md bg-[#14243C] px-4 py-2 text-xs text-white">
    <ZoomIn className="h-4 w-4" />
    View Publication
  </span>
</a>
      </div>

      <div className="p-8">
        <p className="eyebrow">Finance · Research Publication</p>

        <h3 className="mt-4 font-display text-3xl text-foreground">
          Sources of Finance and Capital Structure
        </h3>

        <p className="mt-3 text-muted-foreground">
          A Five-Year Comparative Analysis of Nykaa and Selected Industry Peers
        </p>

        <table className="mt-6 w-full border-collapse text-sm">
          <tbody>
            {[
              ["Chapter", "Chapter 2"],
              ["Authors", "Sneha Malhotra, Aarchi Vaish and Ayush Gupta"],
              ["Pages", "9–17"],
              ["Research Area", "Corporate Finance"],
              ["Study Period", "Five Years"],
            ].map(([label, value]) => (
              <tr key={label} className="border-b border-border">
                <td className="py-3 pr-4 font-semibold text-foreground">
                  {label}
                </td>
                <td className="py-3 text-muted-foreground">
                  {value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <h4 className="mt-8 font-display text-xl">
          Research Overview
        </h4>

        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          This chapter studies how Nykaa, the beauty and fashion
          e-commerce company, has financed its business over five
          years. It examines the main sources of finance, including
          equity, debt and retained earnings.
        </p>

        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          The study also examines Nykaa's capital structure and
          compares its mix of debt and equity with selected industry
          peers to understand differences in financing strategies.
        </p>
      </div>
    </div>
  </Reveal>
) : list.length === 0 ? (
              <Reveal className="flex flex-col items-center border border-dashed border-accent/40 px-6 py-20 text-center">
                <Award className="h-8 w-8 text-accent" strokeWidth={1.25} />
                <p className="mt-5 font-display text-2xl text-foreground">Credentials coming soon</p>
                <p className="mt-2 max-w-md text-sm text-muted-foreground">{cat === "All Credentials" ? "Certificates from EY, LinkedIn Learning and more will be added here." : `${cat} certificates will be added here.`}</p>
              </Reveal>
            ) : (
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((c, i) => (
                  <button key={c.id} onClick={() => { setZoom(1); setIdx(i); }} className="group text-left">
                    <div className="overflow-hidden border border-border">
                      {c.image ? (
  <img
    src={c.image}
    alt={c.title}
    loading="lazy"
    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
  />
) : (
  <div className="relative flex aspect-[4/3] flex-col items-center justify-center overflow-hidden bg-[#14243C] px-5 text-center">
    <div className="absolute inset-3 border border-[#B69B65]/30" />

    {c.category === "LinkedIn Learning" ? (
      <Linkedin className="h-12 w-12 text-white" strokeWidth={1.5} />
    ) : c.category === "EY" ? (
      <span className="text-5xl font-bold text-white">EY</span>
    ) : (
      <Award className="h-12 w-12 text-[#B69B65]" />
    )}

    <p className="mt-4 font-display text-xl text-white">
      {c.issuer}
    </p>

    <div className="my-4 h-px w-12 bg-[#B69B65]" />

    <p className="text-[10px] tracking-[0.2em] text-[#B69B65] uppercase">
      Certificate of Completion
    </p>

    <span className="mt-4 inline-flex items-center gap-2 text-xs text-white/70 transition-colors group-hover:text-white">
      View Certificate
      <ExternalLink className="h-3 w-3" />
    </span>
  </div>
)}
                    </div>
                    <p className="eyebrow mt-5">{c.issuer}</p>
                    <h3 className="mt-2 font-display text-lg text-foreground group-hover:text-accent">{c.title}</h3>
                    {c.issueDate && <p className="mt-1 text-xs text-muted-foreground">{c.issueDate}</p>}
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      <Modal open={!!cur} onClose={() => setIdx(null)} label={cur?.title ?? "Certificate"} wide>
        {cur && (
          <div onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}>
            <div className="overflow-auto border border-border bg-muted">
              <motion.div drag={list.length > 1 && zoom === 1 ? "x" : false} dragConstraints={{ left: 0, right: 0 }} onDragEnd={(_, info) => { if (info.offset.x < -80) go(1); if (info.offset.x > 80) go(-1); }} style={{ scale: zoom, transformOrigin: "top left" }}>
                {cur.image ? <img src={cur.image} alt={cur.title} className="w-full" /> : cur.pdf ? <iframe src={cur.pdf} title={cur.title} className="h-[60vh] w-full" /> : <Placeholder label="No file yet" className="aspect-[4/3]" />}
              </motion.div>
            </div>
            <div className="mt-6 flex flex-wrap items-start justify-between gap-6">
              <div>
                <p className="eyebrow">{cur.issuer}</p>
                <h3 className="mt-2 font-display text-2xl text-foreground">{cur.title}</h3>
                <div className="mt-2 space-y-1 text-sm text-muted-foreground">
                  {cur.issueDate && <p>Issued {cur.issueDate}</p>}
                  {cur.credentialId && <p>Credential ID: {cur.credentialId}</p>}
                  {cur.skills?.length ? <p>{cur.skills.join(" · ")}</p> : null}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {cur.image && <><button aria-label="Zoom out" onClick={() => setZoom(Math.max(1, zoom - 0.25))} className="border border-border p-2 hover:text-accent"><ZoomOut className="h-4 w-4" /></button><button aria-label="Zoom in" onClick={() => setZoom(Math.min(3, zoom + 0.25))} className="border border-border p-2 hover:text-accent"><ZoomIn className="h-4 w-4" /></button></>}
                {(cur.pdf || cur.image) && <a href={cur.pdf ?? cur.image} download className="inline-flex items-center gap-2 border border-border px-4 py-2 text-sm hover:text-accent"><Download className="h-4 w-4" />Download</a>}
                {cur.verifyUrl && <a href={cur.verifyUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-primary px-4 py-2 text-sm text-primary-foreground"><ExternalLink className="h-4 w-4" />Verify</a>}
                {list.length > 1 && <><button aria-label="Previous" onClick={() => go(-1)} className="border border-border p-2 hover:text-accent"><ChevronLeft className="h-4 w-4" /></button><button aria-label="Next" onClick={() => go(1)} className="border border-border p-2 hover:text-accent"><ChevronRight className="h-4 w-4" /></button></>}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}

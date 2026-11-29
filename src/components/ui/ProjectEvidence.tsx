import type { Lang, ProjectEvidence as ProjectEvidenceData } from "@/types";

interface ProjectEvidenceProps {
  evidence: ProjectEvidenceData;
  lang: Lang;
}

export default function ProjectEvidence({ evidence, lang }: ProjectEvidenceProps) {
  return (
    <section aria-label={evidence.title[lang]} style={{ marginBottom: "20px" }}>
      <h4
        style={{
          color: "var(--text)",
          fontFamily: "var(--font-geist-mono)",
          fontSize: "12px",
          fontWeight: 600,
          letterSpacing: "0.04em",
          marginBottom: "12px",
          textTransform: "uppercase",
        }}
      >
        {evidence.title[lang]}
      </h4>
      {evidence.facts && <EvidenceFacts facts={evidence.facts} lang={lang} />}
      {evidence.steps && <EvidenceSteps steps={evidence.steps} lang={lang} />}
    </section>
  );
}

function EvidenceFacts({ facts, lang }: { facts: NonNullable<ProjectEvidenceData["facts"]>; lang: Lang }) {
  return (
    <dl
      style={{
        display: "grid",
        gap: "8px 16px",
        gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
      }}
    >
      {facts.map((fact) => (
        <div key={fact.label.en}>
          <dt style={{ color: "var(--text-muted)", fontSize: "12px", marginBottom: "2px" }}>
            {fact.label[lang]}
          </dt>
          <dd style={{ color: "var(--text)", fontSize: "13px", lineHeight: 1.5, margin: 0 }}>
            {fact.value[lang]}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function EvidenceSteps({ steps, lang }: { steps: NonNullable<ProjectEvidenceData["steps"]>; lang: Lang }) {
  return (
    <ol
      style={{
        display: "grid",
        gap: "8px",
        gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
        listStyle: "none",
        margin: 0,
        padding: 0,
      }}
    >
      {steps.map((step, index) => (
        <li
          key={step.en}
          style={{
            background: "var(--surface-dim)",
            border: "1px solid var(--border)",
            borderRadius: "8px",
            color: "var(--text)",
            fontSize: "13px",
            lineHeight: 1.5,
            minHeight: "72px",
            padding: "12px",
          }}
        >
          <span
            aria-hidden="true"
            style={{ color: "var(--accent)", fontFamily: "var(--font-geist-mono)", fontSize: "11px", marginRight: "6px" }}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          {step[lang]}
        </li>
      ))}
    </ol>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import type { Lang, ProfessionalCredential } from "@/types";

const CARD_GAP = 16;

interface ProfessionalCredentialsProps {
  credentials: ProfessionalCredential[];
  lang: Lang;
  copy: {
    title: string;
    subtitle: string;
    issued: string;
    expires: string;
    verify: string;
    previous: string;
    next: string;
  };
}

export default function ProfessionalCredentials({ credentials, lang, copy }: ProfessionalCredentialsProps) {
  const railRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const updateBounds = () => {
      setAtStart(rail.scrollLeft <= 1);
      setAtEnd(rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 1);
    };

    updateBounds();
    rail.addEventListener("scroll", updateBounds, { passive: true });
    window.addEventListener("resize", updateBounds);
    return () => {
      rail.removeEventListener("scroll", updateBounds);
      window.removeEventListener("resize", updateBounds);
    };
  }, []);

  const scrollByCard = (direction: -1 | 1) => {
    const rail = railRef.current;
    const card = rail?.querySelector<HTMLElement>(".credentials-card");
    if (!rail || !card) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollBy({
      left: (card.offsetWidth + CARD_GAP) * direction,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <section aria-labelledby="professional-credentials-title" style={{ marginTop: "64px" }}>
      <div className="credentials-header">
        <div>
          <h3 id="professional-credentials-title" style={{ color: "var(--text)", fontSize: "24px", letterSpacing: "-0.02em", marginBottom: "8px" }}>
            {copy.title}
          </h3>
          <p style={{ color: "var(--text-muted)", fontSize: "14px", maxWidth: "620px" }}>
            {copy.subtitle}
          </p>
        </div>
        <div className="credentials-controls">
          <button type="button" className="credentials-control" aria-label={copy.previous} aria-controls="credentials-rail" disabled={atStart} onClick={() => scrollByCard(-1)}>
            <span aria-hidden="true">←</span>
          </button>
          <button type="button" className="credentials-control" aria-label={copy.next} aria-controls="credentials-rail" disabled={atEnd} onClick={() => scrollByCard(1)}>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
      <ul id="credentials-rail" ref={railRef} className="credentials-rail" aria-label={copy.title}>
        {credentials.map((credential) => (
          <li key={credential.id} className="credentials-card">
            <a
              className="credentials-card-link"
              href={credential.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${copy.verify}: ${credential.title[lang]} — ${credential.issuer}; ${credential.type[lang]}; ${copy.issued} ${credential.issued}${credential.expires ? `; ${copy.expires} ${credential.expires}` : ""}`}
            >
              <div
                className="credentials-card-images"
                data-count={credential.imageUrls.length}
                data-emphasis={credential.imageEmphasis}
                aria-hidden="true"
              >
                {credential.imageUrls.map((src) => (
                  <span key={src} className="credentials-card-image" style={{ backgroundImage: `url(${src})` }} />
                ))}
              </div>
              <p className="credentials-card-issuer">{credential.issuer}</p>
              <h4 className="credentials-card-title">{credential.shortTitle[lang]}</h4>
              <div className="credentials-card-footer">
                <span>
                  {credential.year}
                  {credential.expiresYear ? ` · exp ${credential.expiresYear}` : ""}
                </span>
                <span className="credentials-card-verify" aria-hidden="true">↗</span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

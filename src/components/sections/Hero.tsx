"use client";

import { motion, Variants } from "motion/react";
import { gridBg } from "@/lib/styles";
import ParticleCanvas from "@/components/ui/ParticleCanvas";
import TypeWriter from "@/components/ui/TypeWriter";
import AvatarIllustration from "@/components/ui/AvatarIllustration";
import GradientText from "@/components/ui/GradientText";
import { heroContent } from "@/lib/copy/hero";
import type { Lang } from "@/types";

interface HeroProps {
  lang?: Lang;
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.55, ease: "easeOut" as const },
  }),
};

const nameVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 + i * 0.08, duration: 0.5, ease: "easeOut" as const },
  }),
};

export default function Hero({ lang = "en" }: HeroProps) {
  const t = heroContent[lang];

  return (
    <section
      id="hero"
      className="section-fade-bottom"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        ...gridBg,
      }}
    >
      <ParticleCanvas />

      <div
        style={{
          position: "absolute",
          top: "25%",
          left: "25%",
          width: "288px",
          height: "288px",
          background: "var(--glass-blue-bg)",
          borderRadius: "50%",
          filter: "blur(64px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "25%",
          right: "25%",
          width: "224px",
          height: "224px",
          background: "var(--glass-blue-bg)",
          borderRadius: "50%",
          filter: "blur(64px)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "1152px",
          margin: "0 auto",
          padding: "96px 24px 64px",
          width: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "48px",
            flexWrap: "wrap",
          }}
        >
          <div style={{ flex: 1, minWidth: "280px", maxWidth: "540px" }}>
            <motion.div
              custom={0}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "6px 12px",
                borderRadius: "999px",
                border: "0.5px solid var(--badge-border)",
                background: "var(--badge-bg)",
                marginBottom: "24px",
              }}
            >
              <span
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: "var(--accent)",
                  animation: "blink 2s infinite",
                }}
              />
              <span style={{ fontSize: "12px", color: "var(--accent-text)" }}>
                {t.badge}
              </span>
            </motion.div>

            <motion.div
              custom={1}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
            >
              <p
                style={{
                  fontSize: "14px",
                  color: "var(--text-muted)",
                  marginBottom: "4px",
                }}
              >
                {t.greeting}
              </p>
              <h1
                style={{
                  fontSize: "clamp(48px, 7vw, 72px)",
                  fontWeight: 900,
                  letterSpacing: "-0.05em",
                  color: "var(--text)",
                  lineHeight: 1,
                  marginBottom: "12px",
                }}
              >
                <motion.span
                  custom={0}
                  initial="hidden"
                  animate="visible"
                  variants={nameVariants}
                  style={{ display: "inline-block" }}
                >
                  Pablo
                </motion.span>
                <br />
                <motion.span
                  custom={1}
                  initial="hidden"
                  animate="visible"
                  variants={nameVariants}
                  style={{ display: "inline-block" }}
                >
                  <GradientText>Domínguez</GradientText>
                </motion.span>
                <span style={{ color: "var(--accent)" }}>.</span>
              </h1>
            </motion.div>

            <motion.div
              custom={2}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              style={{
                fontSize: "18px",
                marginBottom: "8px",
                height: "32px",
                display: "flex",
                alignItems: "center",
              }}
            >
              <TypeWriter lang={lang} />
            </motion.div>

            <motion.div
              custom={3}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              style={{ marginBottom: "32px", maxWidth: "440px" }}
            >
              <p
                style={{
                  fontSize: "13px",
                  color: "var(--text-muted)",
                  marginBottom: "20px",
                }}
              >
                {t.role}
              </p>

              <p
                style={{
                  fontSize: "14px",
                  color: "var(--text-muted)",
                  lineHeight: 1.7,
                }}
              >
                {t.description}
              </p>
            </motion.div>

            <motion.div
              custom={5}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}
            >
              <a
                href="#projects"
                style={{
                  padding: "10px 20px",
                  borderRadius: "6px",
                  background: "var(--accent-btn-bg)",
                  color: "var(--accent-btn-text)",
                  fontSize: "13px",
                  fontWeight: 500,
                  textDecoration: "none",
                }}
              >
                {t.cta_projects}
              </a>
              <a
                href="#contact"
                style={{
                  padding: "10px 20px",
                  borderRadius: "6px",
                  border: "0.5px solid var(--border)",
                  color: "var(--text-muted)",
                  fontSize: "13px",
                  fontWeight: 500,
                  textDecoration: "none",
                }}
              >
                {t.cta_contact}
              </a>
            </motion.div>

            <motion.nav
              aria-label={t.proof_label}
              custom={6}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              style={{ marginTop: "32px" }}
            >
              <p
                style={{
                  color: "var(--text-muted)",
                  fontFamily: "var(--font-geist-mono)",
                  fontSize: "11px",
                  letterSpacing: "0.12em",
                  marginBottom: "10px",
                  textTransform: "uppercase",
                }}
              >
                {t.proof_label}
              </p>
              <div className="proof-grid" style={{ display: "grid", gap: "8px", gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}>
                {t.proof.map((proof) => (
                  <a
                    key={proof.href}
                    href={proof.href}
                    style={{
                      background: "var(--surface-dim)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      color: "var(--text)",
                      display: "flex",
                      flexDirection: "column",
                      gap: "2px",
                      justifyContent: "center",
                      minHeight: "56px",
                      padding: "10px 12px",
                      textDecoration: "none",
                    }}
                  >
                    <span style={{ color: "var(--accent)", fontSize: "12px", fontWeight: 600 }}>{proof.label}</span>
                    <span style={{ color: "var(--text-muted)", fontSize: "11px", lineHeight: 1.3 }}>{proof.detail}</span>
                  </a>
                ))}
              </div>
            </motion.nav>

            <motion.div
              custom={7}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginTop: "48px",
                color: "var(--text-muted)",
              }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path strokeLinecap="round" d="M12 5v14M5 12l7 7 7-7" />
              </svg>
              <span
                style={{
                  fontSize: "11px",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                }}
              >
                {t.scroll}
              </span>
            </motion.div>
          </div>

          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            style={{ display: "flex", justifyContent: "center", flexShrink: 0 }}
          >
            <AvatarIllustration />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

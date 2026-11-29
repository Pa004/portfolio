import { describe, expect, it } from "vitest";
import { expectBilingualParity } from "./helpers";
import { heroContent } from "../copy/hero";
import { aboutContent, statsData } from "../copy/about";
import { skillsContent } from "../copy/skills";
import { projectsContent } from "../copy/projects";
import { educationContent } from "../copy/education";
import { experienceContent, experienceItems } from "../copy/experience";
import { contactContent } from "../copy/contact";
import { footerContent } from "../copy/footer";
import { navLinks } from "../copy/navbar";

const NAV_SECTION_IDS = [
  "about",
  "skills",
  "projects",
  "experience",
  "education",
  "contact",
];

describe("section copy exports", () => {
  it.each([
    ["hero", heroContent],
    ["about", aboutContent],
    ["skills", skillsContent],
    ["projects", projectsContent],
    ["education", educationContent],
    ["experience", experienceContent],
    ["contact", contactContent],
    ["footer", footerContent],
  ])("%s content has full bilingual parity", (_name, content) => {
    expectBilingualParity(content);
  });

  it("about statsData are bilingual and well-formed", () => {
    expectBilingualParity(statsData);
    for (const stat of statsData) {
      expect(stat.value).toBeGreaterThan(0);
      expect(typeof stat.suffix).toBe("string");
    }
  });

  it("reports the current public repository count", () => {
    const repositories = statsData.find(
      (stat) => stat.label.en === "GitHub repositories"
    );
    expect(repositories).toMatchObject({ value: 23, suffix: "" });
  });

  it("provides proof links and an opportunity email template", () => {
    expect(heroContent.en.proof).toHaveLength(3);
    expect(contactContent.en.email_subject).not.toBe("");
    expect(contactContent.es.email_body).not.toBe("");
  });

  it("experience items are bilingual and have distinct ids", () => {
    expectBilingualParity(experienceItems);
    const ids = experienceItems.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const item of experienceItems) {
      expect(["blue", "cyan", "purple"]).toContain(item.accent);
    }
  });

  it("navLinks are bilingual and point to existing sections", () => {
    expectBilingualParity(navLinks);
    for (const link of navLinks) {
      const target = link.href.replace(/^#/, "");
      expect(NAV_SECTION_IDS, `#${target} should be a real section`).toContain(
        target
      );
    }
  });
});

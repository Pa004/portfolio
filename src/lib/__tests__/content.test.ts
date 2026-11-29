import { describe, expect, it } from "vitest";
import { expectBilingualParity, isBilingual } from "./helpers";
import { links, projects, skills, educationItems } from "../content";

describe("projects", () => {
  it("each project has bilingual description", () => {
    for (const project of projects) {
      expect(isBilingual(project.description)).toBe(true);
      expect(project.description.en.trim()).not.toBe("");
      expect(project.description.es.trim()).not.toBe("");
    }
  });

  it("has unique ids and a valid status", () => {
    const ids = projects.map((project) => project.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const project of projects) {
      expect(["live", "deployed", "repository"]).toContain(project.status);
    }
  });

  it("featured projects render a preview image", () => {
    // ProjectCard only renders the image block when featured is true.
    for (const project of projects.filter((p) => p.featured)) {
      expect(project.imageUrl).toBeTruthy();
    }
  });
  it("has at least one featured project with a live/demo link", () => {
    const withUrl = projects.filter(
      (project) => project.liveUrl || project.repoUrl
    );
    expect(withUrl.length).toBeGreaterThan(0);
  });

  it("grid counts match the fixed layouts", () => {
    // Featured grid is 2x2, secondary grid is 1x3: any other count leaves gaps.
    expect(projects.filter((p) => p.featured).length).toBe(4);
    expect(projects.filter((p) => !p.featured).length).toBe(3);
  });

  it("project links point to known homes", () => {
    for (const project of projects) {
      if (project.repoUrl) {
        expect(project.repoUrl.startsWith("https://github.com/Pa004/")).toBe(true);
      }
      if (project.liveUrl) {
        expect(project.liveUrl.startsWith("https://")).toBe(true);
      }
      if (project.imageUrl) {
        expect(project.imageUrl.startsWith("/projects/")).toBe(true);
      }
    }
  });

  it("labels restricted-access and repository-only projects accurately", () => {
    const roomify = projects.find((project) => project.id === "roomify");
    expect(roomify?.status).toBe("deployed");
    expect(roomify?.liveAction?.en).toBe("Open in Puter");

    for (const id of ["eventual", "chatcito", "e2e-apis"]) {
      const project = projects.find((item) => item.id === id);
      expect(project?.status).toBe("repository");
      expect(project?.liveUrl).toBeUndefined();
    }
  });

  it("provides bilingual evidence for the production and architecture projects", () => {
    const summerDent = projects.find((project) => project.id === "summer-dent");
    const sentinel = projects.find((project) => project.id === "sentinel");

    expect(summerDent?.evidence?.facts).toHaveLength(4);
    expect(sentinel?.evidence?.steps).toHaveLength(3);
    expectBilingualParity(summerDent?.evidence);
    expectBilingualParity(sentinel?.evidence);
  });

  it("gives every project evidence so no card is left empty", () => {
    for (const project of projects) {
      const facts = project.evidence?.facts ?? [];
      const steps = project.evidence?.steps ?? [];
      expect(facts.length + steps.length, `${project.id} needs evidence`).toBeGreaterThan(0);
      expectBilingualParity(project.evidence);
    }
  });
});

describe("skills", () => {
  it("each skill category is bilingual and has items", () => {
    expectBilingualParity(skills);
    for (const skill of skills) {
      expect(skill.items.length).toBeGreaterThan(0);
      expect(["blue", "cyan", "purple", "gray"]).toContain(skill.color);
    }
  });
});

describe("education", () => {
  it("items are bilingual and have distinct ids", () => {
    expectBilingualParity(educationItems);
    const ids = educationItems.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const item of educationItems) {
      expect(["degree", "cert"]).toContain(item.type);
      expect(["blue", "cyan", "purple"]).toContain(item.accent);
    }
  });
});

describe("links", () => {
  it("provides contact and profile urls", () => {
    expect(links.github).toBeTruthy();
    expect(links.linkedin).toBeTruthy();
    expect(links.email).toMatch(/@/);
  });
});

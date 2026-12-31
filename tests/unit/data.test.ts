import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import skillsJson from "@/data/skills.json";
import projectsJson from "@/data/projects.json";
import toolsJson from "@/data/tools.json";
import profileJson from "@/data/profile.json";
import type { ProfileData, ProjectData, SkillData, ToolData } from "@/core/types";
import { getIcon } from "@/lib/iconMap";

const skills = skillsJson as unknown as readonly SkillData[];
const projects = projectsJson as unknown as readonly ProjectData[];
const tools = toolsJson as unknown as readonly ToolData[];
const profile = profileJson as unknown as ProfileData;

const publicDir = join(process.cwd(), "public");

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function collectStrings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(collectStrings);
  if (value !== null && typeof value === "object") {
    return Object.values(value).flatMap(collectStrings);
  }
  return [];
}

function collectMediaPaths(value: unknown): string[] {
  return collectStrings(value).filter((text) => text.startsWith("/images/"));
}

describe("skills JSON", () => {
  it("has unique slugs", () => {
    const slugs = skills.map((skill) => skill.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("has all required fields", () => {
    for (const skill of skills) {
      expect(isNonEmptyString(skill.slug)).toBe(true);
      expect(isNonEmptyString(skill.title)).toBe(true);
      expect(isNonEmptyString(skill.icon)).toBe(true);
      expect(isNonEmptyString(skill.homeTagline)).toBe(true);
      expect(isNonEmptyString(skill.accent.header)).toBe(true);
      expect(isNonEmptyString(skill.accent.title)).toBe(true);
      expect(isNonEmptyString(skill.accent.homeCard)).toBe(true);
      expect(["jupyter", "tableau", "browserSearch"]).toContain(skill.hero.type);
      expect(skill.overview.length).toBeGreaterThan(0);
      for (const paragraph of skill.overview) {
        expect(isNonEmptyString(paragraph)).toBe(true);
      }
      expect(skill.gallery.length).toBeGreaterThan(0);
      for (const item of skill.gallery) {
        expect(isNonEmptyString(item.src)).toBe(true);
        expect(isNonEmptyString(item.alt)).toBe(true);
      }
      expect(skill).toHaveProperty("video");
      if (skill.video !== null) {
        expect(isNonEmptyString(skill.video.src)).toBe(true);
        expect(isNonEmptyString(skill.video.poster)).toBe(true);
      }
    }
  });

  it("keeps carousel configuration valid and developer without carousel", () => {
    const developer = skills.find((skill) => skill.slug === "developer");
    expect(developer?.carousel).toBeUndefined();
    expect(skills.find((skill) => skill.slug === "scientist")?.carousel).toBeDefined();
    expect(skills.find((skill) => skill.slug === "analyst")?.carousel).toBeDefined();
    for (const skill of skills) {
      if (!skill.carousel) continue;
      expect(isNonEmptyString(skill.carousel.badge)).toBe(true);
      expect(isNonEmptyString(skill.carousel.tagline)).toBe(true);
      expect(["jupyter", "tableau"]).toContain(skill.carousel.preview);
    }
  });

  it("uses skill icons that exist in iconMap", () => {
    for (const skill of skills) {
      expect(getIcon(skill.icon)).toBeDefined();
    }
  });
});

describe("projects JSON", () => {
  it("has unique slugs", () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("has all required fields", () => {
    for (const project of projects) {
      expect(isNonEmptyString(project.slug)).toBe(true);
      expect(isNonEmptyString(project.title)).toBe(true);
      expect(isNonEmptyString(project.category)).toBe(true);
      expect(isNonEmptyString(project.tagline)).toBe(true);
      expect(isNonEmptyString(project.accent.header)).toBe(true);
      expect(isNonEmptyString(project.accent.title)).toBe(true);
      expect(isNonEmptyString(project.accent.carousel)).toBe(true);
      expect(isNonEmptyString(project.accent.button)).toBe(true);
      expect(project.preview.type).toBe("phoneImage");
      expect(isNonEmptyString(project.preview.image)).toBe(true);
      expect(project.hero.type).toBe("phone");
      expect(isNonEmptyString(project.hero.image)).toBe(true);
      expect(project.overview.length).toBeGreaterThan(0);
      for (const paragraph of project.overview) {
        expect(isNonEmptyString(paragraph)).toBe(true);
      }
      expect(project).toHaveProperty("video");
      if (project.video !== null) {
        expect(isNonEmptyString(project.video.src)).toBe(true);
        expect(isNonEmptyString(project.video.poster)).toBe(true);
      }
      for (const item of project.gallery ?? []) {
        expect(isNonEmptyString(item.src)).toBe(true);
        expect(isNonEmptyString(item.alt)).toBe(true);
      }
      for (const tool of project.tools ?? []) {
        expect(isNonEmptyString(tool.name)).toBe(true);
        expect(isNonEmptyString(tool.icon)).toBe(true);
      }
      if (project.creator) {
        expect(isNonEmptyString(project.creator.name)).toBe(true);
        expect(isNonEmptyString(project.creator.avatar)).toBe(true);
      }
    }
  });
});

describe("tools JSON", () => {
  it("has unique ids", () => {
    const ids = tools.map((tool) => tool.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("has all required fields", () => {
    for (const tool of tools) {
      expect(isNonEmptyString(tool.id)).toBe(true);
      expect(isNonEmptyString(tool.name)).toBe(true);
      expect(isNonEmptyString(tool.description)).toBe(true);
      expect(isNonEmptyString(tool.url)).toBe(true);
      expect(isNonEmptyString(tool.icon)).toBe(true);
    }
  });

  it("replaces Next JS with Vite JS in the last position", () => {
    const names = tools.map((tool) => tool.name);
    expect(names).not.toContain("Next JS");
    expect(names.at(-1)).toBe("Vite JS");
  });
});

describe("profile JSON", () => {
  it("has all required fields", () => {
    expect(isNonEmptyString(profile.name)).toBe(true);
    expect(isNonEmptyString(profile.email)).toBe(true);
    expect(isNonEmptyString(profile.location)).toBe(true);
    expect(isNonEmptyString(profile.hero.greeting)).toBe(true);
    expect(isNonEmptyString(profile.hero.role)).toBe(true);
    expect(isNonEmptyString(profile.hero.intro)).toBe(true);
    expect(isNonEmptyString(profile.hero.image)).toBe(true);
    expect(isNonEmptyString(profile.hero.imageAlt)).toBe(true);
    for (const section of Object.values(profile.sections)) {
      expect(isNonEmptyString(section)).toBe(true);
    }
    for (const label of Object.values(profile.labels)) {
      expect(isNonEmptyString(label)).toBe(true);
    }
    expect(profile.socials.length).toBeGreaterThan(0);
    for (const social of profile.socials) {
      expect(isNonEmptyString(social.name)).toBe(true);
      expect(isNonEmptyString(social.url)).toBe(true);
      expect(getIcon(social.icon)).toBeDefined();
    }
    expect(isNonEmptyString(profile.footer.title)).toBe(true);
    expect(isNonEmptyString(profile.footer.subtitle)).toBe(true);
    expect(isNonEmptyString(profile.footer.ctaLabel)).toBe(true);
    expect(isNonEmptyString(profile.footer.ctaUrl)).toBe(true);
    expect(isNonEmptyString(profile.footer.name)).toBe(true);
    expect(isNonEmptyString(profile.footer.logo)).toBe(true);
    expect(isNonEmptyString(profile.footer.logoAlt)).toBe(true);
    expect(isNonEmptyString(profile.footer.tagline)).toBe(true);
    expect(isNonEmptyString(profile.mock.phoneTimeCard)).toBe(true);
    expect(isNonEmptyString(profile.mock.phoneTimeDetail)).toBe(true);
    expect(isNonEmptyString(profile.mock.jupyter.label)).toBe(true);
    expect(isNonEmptyString(profile.mock.jupyter.code)).toBe(true);
    expect(isNonEmptyString(profile.mock.jupyter.icon)).toBe(true);
    expect(isNonEmptyString(profile.mock.jupyter.iconAlt)).toBe(true);
    expect(isNonEmptyString(profile.mock.tableau.label)).toBe(true);
    expect(isNonEmptyString(profile.mock.tableau.icon)).toBe(true);
    expect(isNonEmptyString(profile.mock.tableau.iconAlt)).toBe(true);
    expect(isNonEmptyString(profile.mock.browser.title)).toBe(true);
  });
});

describe("media paths", () => {
  it("every image and video path in JSON exists in public/", () => {
    const paths = collectMediaPaths({ skills, projects, tools, profile });
    expect(paths.length).toBeGreaterThan(0);
    const missing = paths.filter(
      (path) => !existsSync(join(publicDir, path.replace(/^\//, ""))),
    );
    expect(missing).toEqual([]);
  });
});

describe("typo fixes", () => {
  const allText = collectStrings({ skills, projects, tools, profile }).join("\n");

  it("removes legacy typo phrases", () => {
    const legacyPhrases = [
      "I'am",
      "My latest project's",
      "Ghazy Portfolio's",
      "A Programmer Big Data & Front-end Developer",
      "Application for analyze data",
      "Application for build websites",
      "stratups",
      "health. tourism",
      "application :",
      "with the existence of data analysts can solve solutions more quickly and efficiently so that it can improve",
    ];
    for (const phrase of legacyPhrases) {
      expect(allText).not.toContain(phrase);
    }
    expect(allText).not.toMatch(/\bindonesia\b/);
    expect(allText).not.toMatch(/\bi\b/);
  });

  it("uses the corrected text from the typo table", () => {
    expect(profile.sections.latestProjects).toBe("My latest projects");
    expect(tools.find((tool) => tool.id === "excel")?.description).toBe(
      "Application for analyzing data",
    );
    expect(tools.find((tool) => tool.id === "vite")?.description).toBe(
      "Application for building websites",
    );
    const analystText = skills
      .find((skill) => skill.slug === "analyst")
      ?.overview.join(" ");
    expect(analystText).toContain(
      "With data analysts, problems can be solved more quickly and efficiently, which can improve",
    );
    const developerText = skills
      .find((skill) => skill.slug === "developer")
      ?.overview.join(" ");
    expect(developerText).toContain("startups");
    expect(developerText).toContain("health, tourism");
  });

  it("capitalizes the first letter of every overview sentence", () => {
    const overviewParagraphs = [
      ...skills.flatMap((skill) => skill.overview),
      ...projects.flatMap((project) => project.overview),
    ];
    for (const paragraph of overviewParagraphs) {
      const sentences = paragraph.split(/(?<=[.!?])\s+/);
      for (const sentence of sentences) {
        expect(sentence).toMatch(/^[A-Z0-9]/);
      }
    }
  });
});

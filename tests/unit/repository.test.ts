import { describe, expect, it } from "vitest";
import {
  profileRepository,
  projectRepository,
  skillRepository,
  toolRepository,
} from "@/core/repositories";

describe("skillRepository", () => {
  it("findBySlug returns the matching skill", () => {
    const scientist = skillRepository.findBySlug("scientist");
    expect(scientist?.slug).toBe("scientist");
    expect(scientist?.title).toBe("Data Scientist");
    expect(scientist?.path).toBe("/skill/scientist");

    const analyst = skillRepository.findBySlug("analyst");
    expect(analyst?.title).toBe("Data Analyst");

    const developer = skillRepository.findBySlug("developer");
    expect(developer?.title).toBe("Front-end Developer");
  });

  it("findBySlug returns undefined for an unknown slug", () => {
    expect(skillRepository.findBySlug("tidak-ada")).toBeUndefined();
  });

  it("getAll covers every skill slug", () => {
    expect(skillRepository.getAll().map((skill) => skill.slug)).toEqual([
      "scientist",
      "analyst",
      "developer",
    ]);
  });
});

describe("projectRepository", () => {
  it("findBySlug returns the matching project", () => {
    const sabuk = projectRepository.findBySlug("sabuk");
    expect(sabuk?.slug).toBe("sabuk");
    expect(sabuk?.title).toBe("Sabuk");
    expect(sabuk?.path).toBe("/project/sabuk");
  });

  it("findBySlug returns undefined for an unknown slug", () => {
    expect(projectRepository.findBySlug("tidak-ada")).toBeUndefined();
  });

  it("getAll covers every project slug", () => {
    expect(projectRepository.getAll().map((project) => project.slug)).toEqual(["sabuk"]);
  });
});

describe("toolRepository", () => {
  it("getAll returns all tools with Vite JS last", () => {
    const tools = toolRepository.getAll();
    expect(tools).toHaveLength(6);
    expect(tools.at(-1)?.name).toBe("Vite JS");
  });
});

describe("profileRepository", () => {
  it("get returns the profile", () => {
    const profile = profileRepository.get();
    expect(profile.name).toBe("Muhammad Ghazy Hikmatiar");
    expect(profile.email).toBe("hikmatiarghazy@gmail.com");
    expect(profile.socials).toHaveLength(4);
  });
});

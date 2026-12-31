import projectsJson from "@/data/projects.json";
import { Project } from "@/core/models";
import type { ProjectData } from "@/core/types";
import { BaseRepository } from "./BaseRepository";

export class ProjectRepository extends BaseRepository<Project> {
  constructor() {
    super((projectsJson as ProjectData[]).map((item) => new Project(item)));
  }
}

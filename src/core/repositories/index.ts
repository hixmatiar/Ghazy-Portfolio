import { ProfileRepository } from "./ProfileRepository";
import { ProjectRepository } from "./ProjectRepository";
import { SkillRepository } from "./SkillRepository";
import { ToolRepository } from "./ToolRepository";

export const skillRepository = new SkillRepository();
export const projectRepository = new ProjectRepository();
export const toolRepository = new ToolRepository();
export const profileRepository = new ProfileRepository();

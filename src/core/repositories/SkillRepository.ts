import skillsJson from "@/data/skills.json";
import { Skill } from "@/core/models";
import type { SkillData } from "@/core/types";
import { BaseRepository } from "./BaseRepository";

export class SkillRepository extends BaseRepository<Skill> {
  constructor() {
    super((skillsJson as SkillData[]).map((item) => new Skill(item)));
  }
}

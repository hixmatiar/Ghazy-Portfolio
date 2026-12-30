import type {
  GalleryItem,
  SkillAccent,
  SkillCarousel,
  SkillData,
  SkillHero,
  Video,
} from "@/core/types";

export class Skill {
  readonly slug: string;
  readonly title: string;
  readonly icon: string;
  readonly homeTagline: string;
  readonly accent: SkillAccent;
  readonly carousel?: SkillCarousel;
  readonly hero: SkillHero;
  readonly overview: readonly string[];
  readonly gallery: readonly GalleryItem[];
  readonly video: Video;

  constructor(data: SkillData) {
    this.slug = data.slug;
    this.title = data.title;
    this.icon = data.icon;
    this.homeTagline = data.homeTagline;
    this.accent = data.accent;
    this.carousel = data.carousel;
    this.hero = data.hero.type;
    this.overview = [...data.overview];
    this.gallery = [...data.gallery];
    this.video = data.video;
  }

  get path(): string {
    return `/skill/${this.slug}`;
  }
}

import type {
  Creator,
  GalleryItem,
  Link,
  ProjectAccent,
  ProjectData,
  ProjectHero,
  ProjectPreview,
  ProjectTool,
  Video,
} from "@/core/types";

export class Project {
  readonly slug: string;
  readonly title: string;
  readonly category: string;
  readonly tagline: string;
  readonly accent: ProjectAccent;
  readonly preview: ProjectPreview;
  readonly hero: ProjectHero;
  readonly timeline?: string;
  readonly creator?: Creator;
  readonly overview: readonly string[];
  readonly tools?: readonly ProjectTool[];
  readonly platformNote?: string;
  readonly links?: Link;
  readonly gallery?: readonly GalleryItem[];
  readonly video: Video;

  constructor(data: ProjectData) {
    this.slug = data.slug;
    this.title = data.title;
    this.category = data.category;
    this.tagline = data.tagline;
    this.accent = data.accent;
    this.preview = data.preview;
    this.hero = data.hero;
    this.timeline = data.timeline;
    this.creator = data.creator;
    this.overview = [...data.overview];
    this.tools = data.tools ? [...data.tools] : undefined;
    this.platformNote = data.platformNote;
    this.links = data.links;
    this.gallery = data.gallery ? [...data.gallery] : undefined;
    this.video = data.video;
  }

  get path(): string {
    return `/project/${this.slug}`;
  }
}

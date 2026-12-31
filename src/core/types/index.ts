export interface GalleryItem {
  src: string;
  alt: string;
}

export type Video = { src: string; poster: string } | null;

export interface Accent {
  header: string;
  title: string;
}

export type SkillHero = "jupyter" | "tableau" | "browserSearch";

export type SkillPreview = "jupyter" | "tableau";

export interface SkillAccent extends Accent {
  homeCard: string;
  carousel?: string;
}

export interface SkillCarousel {
  badge: string;
  tagline: string;
  preview: SkillPreview;
}

export interface SkillData {
  slug: string;
  title: string;
  icon: string;
  homeTagline: string;
  accent: SkillAccent;
  carousel?: SkillCarousel;
  hero: { type: SkillHero };
  overview: string[];
  gallery: GalleryItem[];
  video: Video;
}

export interface ProjectAccent extends Accent {
  carousel: string;
  button: string;
}

export interface ProjectPreview {
  type: "phoneImage";
  image: string;
}

export interface ProjectHero {
  type: "phone";
  image: string;
}

export interface Creator {
  name: string;
  avatar: string;
}

export interface ProjectTool {
  name: string;
  icon: string;
}

export interface Link {
  install?: string;
  source?: string;
}

export interface ProjectData {
  slug: string;
  title: string;
  category: string;
  tagline: string;
  accent: ProjectAccent;
  preview: ProjectPreview;
  hero: ProjectHero;
  timeline?: string;
  creator?: Creator;
  overview: string[];
  tools?: ProjectTool[];
  platformNote?: string;
  links?: Link;
  gallery?: GalleryItem[];
  video: Video;
}

export interface ToolData {
  id: string;
  name: string;
  description: string;
  url: string;
  icon: string;
}

export interface ProfileHero {
  greeting: string;
  role: string;
  intro: string;
  image: string;
  imageAlt: string;
}

export interface ProfileSections {
  developIdeas: string;
  latestProjects: string;
  myTools: string;
}

export interface ProfileLabels {
  overview: string;
  timeline: string;
  creator: string;
  install: string;
  source: string;
  backHome: string;
  emailCopied: string;
  loading: string;
  scrollTop: string;
}

export interface SocialLink {
  name: string;
  icon: string;
  url: string;
}

export interface ProfileFooter {
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaUrl: string;
  name: string;
  logo: string;
  logoAlt: string;
  tagline: string;
}

export interface MockIcon {
  label: string;
  icon: string;
  iconAlt: string;
}

export interface JupyterMock extends MockIcon {
  code: string;
}

export interface ProfileMock {
  phoneTimeCard: string;
  phoneTimeDetail: string;
  jupyter: JupyterMock;
  tableau: MockIcon;
  browser: { title: string };
}

export interface ProfileData {
  name: string;
  email: string;
  location: string;
  hero: ProfileHero;
  sections: ProfileSections;
  labels: ProfileLabels;
  socials: SocialLink[];
  footer: ProfileFooter;
  mock: ProfileMock;
}

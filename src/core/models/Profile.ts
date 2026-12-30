import type {
  ProfileData,
  ProfileFooter,
  ProfileHero,
  ProfileLabels,
  ProfileMock,
  ProfileSections,
  SocialLink,
} from "@/core/types";

export class Profile {
  readonly name: string;
  readonly email: string;
  readonly location: string;
  readonly hero: ProfileHero;
  readonly sections: ProfileSections;
  readonly labels: ProfileLabels;
  readonly socials: readonly SocialLink[];
  readonly footer: ProfileFooter;
  readonly mock: ProfileMock;

  constructor(data: ProfileData) {
    this.name = data.name;
    this.email = data.email;
    this.location = data.location;
    this.hero = data.hero;
    this.sections = data.sections;
    this.labels = data.labels;
    this.socials = [...data.socials];
    this.footer = data.footer;
    this.mock = data.mock;
  }
}

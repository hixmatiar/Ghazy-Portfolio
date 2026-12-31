import profileJson from "@/data/profile.json";
import { Profile } from "@/core/models";
import type { ProfileData } from "@/core/types";

export class ProfileRepository {
  private readonly profile: Profile;

  constructor(data: ProfileData = profileJson as ProfileData) {
    this.profile = new Profile(data);
  }

  get(): Profile {
    return this.profile;
  }
}

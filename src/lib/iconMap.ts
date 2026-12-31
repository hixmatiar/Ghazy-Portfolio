import {
  Browsers,
  ChartBar,
  Database,
  GithubLogo,
  InstagramLogo,
  LinkedinLogo,
  YoutubeLogo,
} from "@phosphor-icons/react";
import type { Icon } from "@phosphor-icons/react";

export const iconMap = {
  Browsers,
  ChartBar,
  Database,
  GithubLogo,
  InstagramLogo,
  LinkedinLogo,
  YoutubeLogo,
} as const satisfies Record<string, Icon>;

const icons: Record<string, Icon | undefined> = iconMap;

export function getIcon(name: string): Icon | undefined {
  return icons[name];
}

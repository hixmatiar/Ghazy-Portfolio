import type { SocialLink } from "@/core/types";
import { getIcon } from "@/lib/iconMap";

interface SocialLinksProps {
  socials: readonly SocialLink[];
}

export function SocialLinks({ socials }: SocialLinksProps) {
  return (
    <div className="flex gap-3 items-center justify-center lg:justify-normal mt-3 lg:mt-0">
      {socials.map((social) => {
        const IconComponent = getIcon(social.icon);
        return (
          <a key={social.name} href={social.url} aria-label={social.name}>
            {IconComponent ? <IconComponent size={30} color="black" /> : null}
          </a>
        );
      })}
    </div>
  );
}

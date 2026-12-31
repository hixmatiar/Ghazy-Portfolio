import type { Profile, Skill, Tool } from "@/core/models";
import { Card, type RolePreview } from "./Card";

type CardGridProps =
  | { variant: "role"; skills: readonly Skill[]; profile: Profile }
  | { variant: "tool"; tools: readonly Tool[] };

function toRolePreview(skill: Skill, profile: Profile): RolePreview {
  switch (skill.hero) {
    case "jupyter":
      return {
        type: "jupyter",
        icon: profile.mock.jupyter.icon,
        iconAlt: profile.mock.jupyter.iconAlt,
        label: profile.mock.jupyter.label,
        code: profile.mock.jupyter.code,
      };
    case "tableau":
      return {
        type: "tableau",
        icon: profile.mock.tableau.icon,
        iconAlt: profile.mock.tableau.iconAlt,
        label: profile.mock.tableau.label,
      };
    case "browserSearch":
      return { type: "browser", title: profile.mock.browser.title };
  }
}

export function CardGrid(props: CardGridProps) {
  if (props.variant === "tool") {
    return (
      <div className="w-full h-fit grid grid-cols-4 lg:grid-cols-6 gap-4 justify-center">
        {props.tools.map((tool) => (
          <Card key={tool.id} variant="tool" tool={tool} />
        ))}
      </div>
    );
  }

  const { skills, profile } = props;

  return (
    <main className="grid grid-cols-1 lg:grid-cols-6 gap-10 w-full h-fit justify-center bg-[#F8F4E1] lg:mt-[8em] mt-[-64px] text-black">
      {skills.map((skill, index) => (
        <Card
          key={skill.slug}
          variant="role"
          to={skill.path}
          title={skill.title}
          icon={skill.icon}
          homeTagline={skill.homeTagline}
          colorClassName={skill.accent.homeCard}
          preview={toRolePreview(skill, profile)}
          className={index < 2 ? "lg:col-span-3" : "lg:col-span-6"}
        />
      ))}
    </main>
  );
}

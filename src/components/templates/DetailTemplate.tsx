import { AndroidLogo, DownloadSimple, GithubLogo } from "@phosphor-icons/react";
import type { Profile, Project, Skill } from "@/core/models";
import { cn } from "@/lib/utils";
import { AnimatedContent } from "@/components/animations/AnimatedContent";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { SplitText } from "@/components/animations/SplitText";
import { SmartImage } from "@/components/atoms/SmartImage";
import { BackButton } from "@/components/molecules/BackButton";
import { BrowserPreview } from "@/components/molecules/BrowserPreview";
import { JupyterPreview } from "@/components/molecules/JupyterPreview";
import { PhoneFrame } from "@/components/molecules/PhoneFrame";
import { TableauPreview } from "@/components/molecules/TableauPreview";
import { VideoPlayer } from "@/components/molecules/VideoPlayer";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Footer } from "@/components/organisms/Footer";
import { Gallery } from "@/components/organisms/Gallery";
import { Overview } from "@/components/organisms/Overview";

type DetailTemplateProps =
  | { variant: "skill"; skill: Skill; profile: Profile }
  | { variant: "project"; project: Project; profile: Profile };

const SPLIT_TEXT_PROPS = {
  delay: 100,
  duration: 0.6,
  ease: "power3.out",
  splitType: "chars",
  from: { opacity: 0, y: 40 },
  to: { opacity: 1, y: 0 },
  threshold: 0.1,
} as const;

const ANIMATED_CONTENT_PROPS = {
  distance: 50,
  direction: "vertical",
  reverse: false,
  duration: 1.2,
  initialOpacity: 0.2,
  animateOpacity: true,
  scale: 1.1,
  threshold: 0.2,
  delay: 0.3,
} as const;

const SCROLL_REVEAL_PROPS = {
  baseOpacity: 0,
  enableBlur: true,
  baseRotation: 5,
  blurStrength: 15,
} as const;

function SkillHeroPreview({ skill, profile }: { skill: Skill; profile: Profile }) {
  switch (skill.hero) {
    case "jupyter":
      return (
        <JupyterPreview
          icon={profile.mock.jupyter.icon}
          iconAlt={profile.mock.jupyter.iconAlt}
          label={profile.mock.jupyter.label}
          code={profile.mock.jupyter.code}
          variant="hero"
        />
      );
    case "tableau":
      return (
        <TableauPreview
          icon={profile.mock.tableau.icon}
          iconAlt={profile.mock.tableau.iconAlt}
          label={profile.mock.tableau.label}
          variant="hero"
        />
      );
    case "browserSearch":
      return <BrowserPreview title={profile.mock.browser.title} variant="hero" />;
  }
}

function SkillDetail({ skill, profile }: { skill: Skill; profile: Profile }) {
  return (
    <section className="w-full h-fit bg-[#f8f4e1] text-black">
      <header>
        <div
          className={cn(
            "font-zain w-full pt-12 lg:pt-24 bg-gradient-to-b flex justify-center items-center text-5xl lg:text-9xl",
            skill.accent.header,
            "to-[#f8f4e1]",
            skill.accent.title,
          )}
        >
          <SplitText text={skill.title} {...SPLIT_TEXT_PROPS} />
        </div>
      </header>

      <main className="px-[2em] xl:px-[12em] w-full h-fit">
        <AnimatedContent {...ANIMATED_CONTENT_PROPS}>
          <div className="w-full h-auto">
            <SkillHeroPreview skill={skill} profile={profile} />
          </div>
        </AnimatedContent>

        <Overview
          variant="skill"
          label={profile.labels.overview}
          titleClassName={skill.accent.title}
          paragraphs={skill.overview}
        />

        <VideoPlayer video={skill.video} />
        <Gallery items={skill.gallery} shape="video" />
        <BackButton label={profile.labels.backHome} />
      </main>

      <footer>
        <Footer profile={profile} />
      </footer>
    </section>
  );
}

function ProjectDetail({ project, profile }: { project: Project; profile: Profile }) {
  const tools = project.tools ?? [];
  const gallery = project.gallery ?? [];
  const links = project.links;

  return (
    <section className="w-full h-fit bg-vanilla text-black">
      <header className={cn("bg-gradient-to-b to-vanilla", project.accent.header)}>
        <h1
          className={cn(
            "font-zain w-full pt-12 lg:pt-24 flex justify-center items-center text-7xl lg:text-9xl",
            project.accent.title,
          )}
        >
          <SplitText text={project.title} {...SPLIT_TEXT_PROPS} />
        </h1>

        {project.timeline ? (
          <div className="font-zain text-center mt-6">
            <h1 className={cn("text-xl lg:text-3xl", project.accent.title)}>
              <SplitText text={profile.labels.timeline} {...SPLIT_TEXT_PROPS} />
            </h1>
            <h1 className="text-black text-md lg:text-xl mt-[-8px]">
              <SplitText text={project.timeline} {...SPLIT_TEXT_PROPS} />
            </h1>
          </div>
        ) : null}

        {project.creator ? (
          <div className="font-zain text-center mt-4 md:mt-8">
            <h1 className={cn("text-xl lg:text-3xl", project.accent.title)}>
              <SplitText text={profile.labels.creator} {...SPLIT_TEXT_PROPS} />
            </h1>
            <AnimatedContent {...ANIMATED_CONTENT_PROPS}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    aria-label={project.creator.name}
                    className="mx-auto mt-[-8px] flex justify-center rounded-full cursor-pointer"
                  >
                    <span className="w-12 h-12 lg:w-16 lg:h-16 bg-gray-300 rounded-full relative overflow-hidden flex justify-center items-center border-[#f8f4e1]">
                      <SmartImage
                        src={project.creator.avatar}
                        alt={project.creator.name}
                        fill
                      />
                    </span>
                  </button>
                </TooltipTrigger>
                <TooltipContent
                  side="bottom"
                  className="bg-accent-navy text-vanilla"
                >
                  {project.creator.name}
                </TooltipContent>
              </Tooltip>
            </AnimatedContent>
          </div>
        ) : null}
      </header>

      <main className="px-[2em] xl:px-[12em]">
        <AnimatedContent {...ANIMATED_CONTENT_PROPS}>
          <div className="flex justify-center w-full h-full my-8 md:mt-12">
            <PhoneFrame
              image={project.hero.image}
              imageAlt={`${project.title} ${project.category}`}
              time={profile.mock.phoneTimeDetail}
              variant="detail"
            />
          </div>
        </AnimatedContent>

        <Overview
          variant="project"
          label={profile.labels.overview}
          titleClassName={project.accent.title}
          paragraphs={project.overview}
        >
          {tools.length > 0 ? (
            <div className="w-fit h-fit flex gap-2 flex-wrap">
              {tools.map((tool) => (
                <div
                  key={tool.name}
                  className="w-fit h-fit px-4 py-1 border-2 border-black rounded-full flex gap-2 items-center"
                >
                  <div className="w-3 h-3 relative">
                    <SmartImage src={tool.icon} alt={tool.name} fill />
                  </div>
                  <p className="text-sm">{tool.name}</p>
                </div>
              ))}
            </div>
          ) : null}
        </Overview>

        {project.platformNote ? (
          <div className="w-full h-fit text-sm/6 lg:text-lg/8 mt-8 md:mt-16 flex justify-center gap-2 items-center">
            <div>
              <ScrollReveal {...SCROLL_REVEAL_PROPS}>
                {project.platformNote}
              </ScrollReveal>
            </div>
            <span>
              <AndroidLogo size={24} color="black" />
            </span>
          </div>
        ) : null}

        {links && (links.install || links.source) ? (
          <div className="w-full h-fit flex justify-center mt-[-4px] gap-2">
            {links.install ? (
              <Button
                asChild
                variant="unstyled"
                className={cn(
                  "w-fit h-fit px-4 py-1 border-2 rounded-full cursor-pointer flex items-center gap-2",
                  project.accent.button,
                )}
              >
                <a href={links.install}>
                  <DownloadSimple size={16} weight="bold" />
                  {profile.labels.install}
                </a>
              </Button>
            ) : null}
            {links.source ? (
              <Button
                asChild
                variant="unstyled"
                className="w-fit h-fit border-2 rounded-full cursor-pointer flex gap-2 items-center px-4 py-1"
              >
                <a href={links.source}>
                  <GithubLogo size={16} weight="bold" />
                  {profile.labels.source}
                </a>
              </Button>
            ) : null}
          </div>
        ) : null}

        <VideoPlayer video={project.video} />

        {gallery.length > 0 ? (
          <Gallery
            items={gallery}
            shape="phone"
            phoneTime={profile.mock.phoneTimeDetail}
          />
        ) : null}

        <BackButton label={profile.labels.backHome} />
      </main>

      <footer>
        <Footer profile={profile} />
      </footer>
    </section>
  );
}

export function DetailTemplate(props: DetailTemplateProps) {
  if (props.variant === "project") {
    return <ProjectDetail project={props.project} profile={props.profile} />;
  }
  return <SkillDetail skill={props.skill} profile={props.profile} />;
}

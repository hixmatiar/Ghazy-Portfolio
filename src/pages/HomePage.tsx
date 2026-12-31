import type { Profile, Project, Skill } from "@/core/models";
import { profileRepository, projectRepository, skillRepository, toolRepository } from "@/core/repositories";
import { AnimatedContent } from "@/components/animations/AnimatedContent";
import { BlurText } from "@/components/animations/BlurText";
import { ScrollFloat } from "@/components/animations/ScrollFloat";
import { SplitText } from "@/components/animations/SplitText";
import { SmartImage } from "@/components/atoms/SmartImage";
import type { ProjectSlidePreview } from "@/components/organisms/Card";
import { CardCarousel, type CardCarouselItem } from "@/components/organisms/CardCarousel";
import { CardGrid } from "@/components/organisms/CardGrid";
import { Footer } from "@/components/organisms/Footer";
import { cn } from "@/lib/utils";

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

function SectionHeading({ children }: { children: string }) {
  return (
    <div className="font-zain text-[2em] md:text-[3.5em] xl:text-[5.5em] pt-20 lg:pt-32 xl:px-[2.1em] text-[#1c3c63] md:text-center">
      <ScrollFloat
        animationDuration={1}
        ease="back.inOut(2)"
        scrollStart="center bottom+=50%"
        scrollEnd="bottom bottom-=40%"
        stagger={0.03}
      >
        {children}
      </ScrollFloat>
    </div>
  );
}

function toSkillCarouselItem(skill: Skill, profile: Profile): CardCarouselItem | null {
  if (!skill.carousel) return null;

  const preview: ProjectSlidePreview =
    skill.carousel.preview === "jupyter"
      ? {
          type: "jupyter",
          icon: profile.mock.jupyter.icon,
          iconAlt: profile.mock.jupyter.iconAlt,
          label: profile.mock.jupyter.label,
          code: profile.mock.jupyter.code,
        }
      : {
          type: "tableau",
          icon: profile.mock.tableau.icon,
          iconAlt: profile.mock.tableau.iconAlt,
          label: profile.mock.tableau.label,
        };

  return {
    to: skill.path,
    title: skill.title,
    tagline: skill.carousel.tagline,
    badge: skill.carousel.badge,
    badgeSize: "skill",
    preview,
    slideClassName: skill.accent.carousel ?? "",
  };
}

function toProjectCarouselItem(project: Project, profile: Profile): CardCarouselItem {
  const preview: ProjectSlidePreview = {
    type: "phoneImage",
    image: project.preview.image,
    imageAlt: `${project.title} ${project.category}`,
    time: profile.mock.phoneTimeCard,
  };

  return {
    to: project.path,
    title: project.title,
    tagline: project.tagline,
    badge: project.category,
    preview,
    slideClassName: project.accent.carousel,
  };
}

export default function HomePage() {
  const profile = profileRepository.get();
  const skills = skillRepository.getAll();
  const projects = projectRepository.getAll();
  const tools = toolRepository.getAll();
  const skillCarouselItems = skills
    .map((skill) => toSkillCarouselItem(skill, profile))
    .filter((item): item is CardCarouselItem => item !== null);
  const projectCarouselItems = projects.map((project) =>
    toProjectCarouselItem(project, profile),
  );

  return (
    <section className="bg-[#F8F4E1] w-full h-fit">
      <main className="w-full h-fit flex justify-end pt-16 lg:pt-32 px-[2em] xl:px-[12em] bg-gradient-to-b from-sky-300 to-vanilla mb-32 flex-wrap">
        <div className="w-full 2xl:w-4/14 h-fit flex justify-center">
          <div className="w-[288px] md:w-[352px] h-auto rounded-full overflow-hidden aspect-square relative shadow-2xl">
            <SmartImage src={profile.hero.image} alt={profile.hero.imageAlt} fill />
          </div>
        </div>
        <div
          className={cn(
            "font-zain w-full 2xl:w-10/14 h-fit text-accent-navy px-6 text-center 2xl:text-left pt-12 2xl:pt-0",
          )}
        >
          <h1 className="text-[3em] md:text-[5em] lg:text-[7em] xl:text-[8em] 2xl:text-[9em] mt-[-42px] xl:ml-[-10px]">
            <SplitText text={profile.hero.greeting} {...SPLIT_TEXT_PROPS} />
          </h1>
          <h1 className="text-[1.2em] md:text-[2em] lg:text-[2.5em] xl:text-[3em] 2xl:text-6xl mt-[-40px] md:mt-[-78px] lg:mt-[-106px] xl:mt-[-130px] 2xl:mt-[-110px]">
            <SplitText text={profile.hero.role} {...SPLIT_TEXT_PROPS} />
          </h1>
          <div className="flex justify-center 2xl:justify-start">
            <h1 className="text-black mt-6 w-full text-xs md:text-sm 2xl:text-lg md:max-w-[448px] lg:max-w-[512px] xl:max-w-[812px] max-w-[320px] text-center lg:text-left">
              <BlurText
                text={profile.hero.intro}
                delay={50}
                direction="top"
                threshold={0.1}
                className="flex justify-center 2xl:justify-start"
              />
            </h1>
          </div>
        </div>
      </main>

      <main className="w-full h-fit px-[2em] xl:px-[12em]">
        <AnimatedContent {...ANIMATED_CONTENT_PROPS}>
          <CardGrid variant="role" skills={skills} profile={profile} />
        </AnimatedContent>

        <SectionHeading>{profile.sections.developIdeas}</SectionHeading>

        <main className="w-full h-fit cursor-pointer">
          <AnimatedContent {...ANIMATED_CONTENT_PROPS}>
            <CardCarousel items={skillCarouselItems} delay={3000} />
          </AnimatedContent>
        </main>

        <section>
          <SectionHeading>{profile.sections.latestProjects}</SectionHeading>
          <AnimatedContent {...ANIMATED_CONTENT_PROPS}>
            <main className="w-full h-fit cursor-pointer">
              <CardCarousel items={projectCarouselItems} delay={2500} centeredSlides />
            </main>
          </AnimatedContent>
        </section>

        <SectionHeading>{profile.sections.myTools}</SectionHeading>

        <main className="w-full h-fit">
          <AnimatedContent {...ANIMATED_CONTENT_PROPS}>
            <CardGrid variant="tool" tools={tools} />
          </AnimatedContent>
        </main>
      </main>

      <footer>
        <Footer profile={profile} />
      </footer>
    </section>
  );
}

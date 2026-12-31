import { Navigate, useParams } from "react-router";
import { DetailTemplate } from "@/components/templates/DetailTemplate";
import { profileRepository, skillRepository } from "@/core/repositories";

export default function SkillPage() {
  const { slug } = useParams<{ slug: string }>();

  if (!slug) return <Navigate to="/" replace />;

  const skill = skillRepository.findBySlug(slug);
  if (!skill) return <Navigate to="/" replace />;

  return (
    <DetailTemplate
      key={slug}
      variant="skill"
      skill={skill}
      profile={profileRepository.get()}
    />
  );
}

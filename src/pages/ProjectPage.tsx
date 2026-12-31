import { Navigate, useParams } from "react-router";
import { DetailTemplate } from "@/components/templates/DetailTemplate";
import { profileRepository, projectRepository } from "@/core/repositories";

export default function ProjectPage() {
  const { slug } = useParams<{ slug: string }>();

  if (!slug) return <Navigate to="/" replace />;

  const project = projectRepository.findBySlug(slug);
  if (!project) return <Navigate to="/" replace />;

  return (
    <DetailTemplate
      key={slug}
      variant="project"
      project={project}
      profile={profileRepository.get()}
    />
  );
}

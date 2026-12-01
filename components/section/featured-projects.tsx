"use client";

import ProjectCard from "@/components/card/project-card";
import Container from "@/components/ui/container";
import Section from "@/components/ui/section";
import SectionHeading from "@/components/section-heading";
import { useSectionInView } from "@/lib/hooks";
import { useLocale } from "@/context/locale-context";
import { getLocalizedProjects } from "@/lib/i18n";

export default function FeaturedProjects() {
  const { ref } = useSectionInView("projects", 0.15);
  const { locale, dictionary } = useLocale();
  const { projects } = dictionary;
  const localizedProjects = getLocalizedProjects(locale);

  return (
    <Section id="projects" ref={ref}>
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <SectionHeading eyebrow={projects.eyebrow}>
            {projects.heading}
          </SectionHeading>
          <p className="mt-4 text-[16px] leading-relaxed text-ink-muted">
            {projects.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
          {localizedProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Container>
    </Section>
  );
}

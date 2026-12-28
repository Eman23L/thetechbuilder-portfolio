import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/SectionHeading";
import SectionReveal from "@/components/SectionReveal";
import { portfolio } from "@/data/portfolio";

export default function Projects() {
  return (
    <SectionReveal id="projects" className="section-shell py-14 sm:py-20">
      <SectionHeading
        label="Selected work"
        title={
          <>
            Things I&apos;ve <span className="text-gradient">built and shipped.</span>
          </>
        }
        intro="Live platforms, smart automations and websites for real people and businesses."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {portfolio.projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} featured={index === 0} />
        ))}
      </div>
    </SectionReveal>
  );
}

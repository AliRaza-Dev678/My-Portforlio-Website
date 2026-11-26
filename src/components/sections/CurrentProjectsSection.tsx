import { ProjectLinks, StackChips } from "@/components/ProjectLinks";
import { portfolioData } from "@/data/portfolio";

export function CurrentProjectsSection() {
  return (
    <section id="current-projects" aria-labelledby="current-projects-title" className="section border-t border-border">
      <div className="shell">
        <h2 id="current-projects-title" className="section-title">What I’m working on</h2>
        <p className="section-lede">
          I’m exploring how RAG systems can check their sources and recover when retrieval misses.
        </p>
        <ul className="mt-8 grid gap-5 md:grid-cols-2">
          {portfolioData.currentProjects.map((project) => (
            <li key={project.title} className="flex flex-col rounded-xl border border-border bg-card p-6 md:p-8">
              <h3 className="wide text-xl font-extrabold">{project.title}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{project.description}</p>
              <div className="mt-5">
                <StackChips stack={project.stack} />
              </div>
              <div className="mt-5 border-t border-border pt-4">
                <ProjectLinks links={project.links} project={project.title} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

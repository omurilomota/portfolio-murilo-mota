import type { CSSProperties } from "react";
import type { Project } from "@/data/projects";
import { ArrowUpRight, CheckIcon } from "@/components/Icons";

export function ProjectCard({ project }: { project: Project }) {
  const style = { "--accent": project.accent } as CSSProperties;

  return (
    <article className="project-card" style={style}>
      <a
        className="project-screen"
        href={project.demoUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`Abrir demonstração de ${project.name}, com dados fictícios`}
      >
        <img
          src={project.image}
          alt={`Captura da tela inicial da demonstração ${project.name}`}
          loading="lazy"
          decoding="async"
          width="960"
          height="600"
        />
        <span className="project-screen-badge">Demonstração · dados fictícios</span>
      </a>

      <div className="project-top">
        <span className="project-index">{project.index}</span>
        <span className="project-segment">{project.segment}</span>
      </div>

      <h3 className="project-name">{project.name}</h3>
      <p className="project-summary">{project.summary}</p>

      <div className="project-problem">
        <span>Problema resolvido</span>
        <p>{project.problem}</p>
      </div>

      <ul className="project-benefits" aria-label={`Funcionalidades de ${project.name}`}>
        {project.highlights.map((highlight) => (
          <li key={highlight}>
            <CheckIcon />
            <span>{highlight}</span>
          </li>
        ))}
      </ul>

      {project.demoNote ? (
        <p className="project-demo-note">
          <strong>Nota da demonstração:</strong> {project.demoNote}
        </p>
      ) : null}

      <div className="project-tech">
        <span className="project-tech-label">Tecnologia da demonstração</span>
        <ul className="project-stack" aria-label={`Tecnologias de ${project.name}`}>
          {project.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="project-links">
        <a
          className="project-link project-link-primary"
          href={project.demoUrl}
          target="_blank"
          rel="noreferrer"
        >
          Experimentar projeto
          <ArrowUpRight />
        </a>
        <a
          className="project-link"
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`Ver código de ${project.name} no GitHub`}
        >
          Código
        </a>
      </div>
    </article>
  );
}

import { useState } from "react";
import projects from "../../data/projects";
import SectionTitle from "../ui/SectionTitle";
import ProjectCard from "../ui/ProjectCard";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "web", label: "Web" },
  { id: "backend", label: "Backend" },
];

export default function Projects() {
  const [filter, setFilter] = useState("all");

  const visible = projects.filter(
    (project) => filter === "all" || project.tag === filter
  );

  return (
    <section
      id="projects"
      className="section"
      aria-labelledby="projects-title"
    >
      <div className="container">
        <SectionTitle id="projects-title">
          My <span className="text-primary">Projects</span>
        </SectionTitle>

        {projects.length > 0 && <div className="projects__filters" role="group" aria-label="Filter projects">
          {FILTERS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              className={`projects__filter ${filter === id ? "is-active" : ""}`}
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
            >
              {label}
            </button>
          ))}
        </div>}

        {projects.length === 0 ? (
          <p className="text-center text-muted">Projects will be added soon.</p>
        ) : visible.length > 0 ? (
          <div className="row g-4">
            {visible.map((project) => (
              <div className="col-md-6 col-lg-4" key={project.id}>
                <ProjectCard {...project} />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-muted">No projects in this category yet.</p>
        )}
      </div>
    </section>
  );
}


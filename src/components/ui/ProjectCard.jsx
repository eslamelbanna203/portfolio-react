import { FaArrowUpRightFromSquare, FaCode, FaGithub } from "react-icons/fa6";

export default function ProjectCard({
  title,
  description,
  stack,
  github,
  live,
  image,
}) {
  return (
    <article className="project-card">
      {image ? (
        <img
          className="project-card__image"
          src={image}
          alt={`Screenshot of ${title}`}
          width="600"
          height="375"
          loading="lazy"
        />
      ) : (
        <div className="project-card__image project-card__image--empty" aria-hidden="true">
          <FaCode />
        </div>
      )}

      <div className="project-card__body">
        <h3 className="project-card__title">{title}</h3>
        <p className="project-card__text">{description}</p>

        <ul className="project-card__stack list-unstyled">
          {stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        {(github || live) && (
          <div className="project-card__links">
            {github && (
              <a href={github} target="_blank" rel="noopener noreferrer">
                <FaGithub aria-hidden="true" /> Code
              </a>
            )}
            {live && (
              <a href={live} target="_blank" rel="noopener noreferrer">
                <FaArrowUpRightFromSquare aria-hidden="true" /> Live
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

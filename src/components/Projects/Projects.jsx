import { useState } from "react";
import useProjectLoop from "./useProjectLoop";
import projectSend from "../../assets/projectSend.svg";
import { projects } from "./projectData.js";
import ProjectPreview from "./ProjectPreview";

function ProjectCard({ project, expanded, toggle }) {
  const { title, stack, repo, description, resource } = project;

  return (
    <div className="project">
      <div className="project-info">
        <ProjectPreview project={project} />
        <div className="project-heading">
          <h3>
            <a href={"https://github.com/AbhinavG786/" + repo} target="_blank" rel="noreferrer">
              {title}<img src={projectSend} alt="Open on GitHub" />
            </a>
          </h3>
          {resource && (
            <a className="resource" href={resource.url} target="_blank" rel="noreferrer"
              aria-label={title + " " + resource.label + " (opens in a new tab)"}>
              {resource.label} ↗
            </a>
          )}
        </div>
        <p>{description}</p>
      </div>
      <div className="stack">
        {stack.slice(0, expanded ? stack.length : 3).map(tool => <span key={tool}>{tool}</span>)}
        {stack.length > 3 && (
          <button aria-expanded={expanded} onClick={toggle}
            aria-label={(expanded ? "Collapse" : "Show full") + " tech stack for " + title}>
            {expanded ? "Less" : "+" + (stack.length - 3)}
          </button>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  const [expanded, setExpanded] = useState(null);
  const { track, current, api } = useProjectLoop(projects.length, expanded);

  function move(direction) {
    setExpanded(null);
    api.current.move(direction);
  }

  return (
    <section id="Projects" className="wrap block" aria-label="Projects" aria-roledescription="carousel">
      <div className="command">ls projects/</div>
      <div className="row">
        <h2>Projects</h2>
        <div className="controls">
          <span>{current + 1} / {projects.length}</span>
          <button aria-label="Previous project" onClick={() => move(-1)}>←</button>
          <button aria-label="Next project" onClick={() => move(1)}>→</button>
        </div>
      </div>
      <div className="viewport"
        onPointerEnter={e => api.current.hover(e.pointerType === "mouse")}
        onPointerLeave={() => api.current.hover(false)}
        onTouchStart={e => api.current.start(e.touches[0].clientX)}
        onTouchMove={e => api.current.swipe(e.touches[0].clientX)}
        onTouchEnd={() => { if (api.current.end()) setExpanded(null); }}
        onTouchCancel={() => api.current.end()}
        onFocus={e => {
          if (e.target.matches(":focus-visible")) {
            const index = Array.from(track.current.children).indexOf(e.target.closest(".project"));
            api.current.focus(index);
          }
        }}
        onBlur={e => {
          if (!e.currentTarget.contains(e.relatedTarget) && expanded == null) api.current.resume();
        }}>
        <div className="projects" ref={track}>
          {projects.map((project, index) => (
            <ProjectCard key={project.repo} project={project} expanded={expanded === index}
              toggle={() => setExpanded(expanded === index ? null : index)} />
          ))}
        </div>
      </div>
      <a className="all-projects" href="https://github.com/AbhinavG786" target="_blank" rel="noreferrer">
        View all on GitHub ↗
      </a>
    </section>
  );
}

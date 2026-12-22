import { useEffect, useRef, useState } from "react";
import "./Workflow.css";

const nodes = [
  {
    id: "client", title: "Frontend client", label: "UI",
    description: "I build responsive React interfaces with Tailwind CSS and connect them to backend APIs.",
    icon: "M2 4h20v16H2ZM2 9h20M9 9v11",
  },
  {
    id: "security", title: "Security & performance", label: "HTTPS",
    description: "I check access to protected routes and trace slow requests across services.",
    icon: "M12 2 3 6v5q0 7 9 11 9-4 9-11V6ZM8 12l3 3 5-6",
  },
  {
    id: "backend", title: "Backend services", label: "API",
    description: "I build Node.js and Express APIs that validate requests and run application logic.",
    icon: "M3 3h18v7H3ZM3 14h18v7H3ZM6 6.5h2M6 17.5h2",
  },
  {
    id: "database", title: "Databases", label: "DATA",
    description: "I model data in PostgreSQL and MongoDB and tune queries and indexes.",
    icon: "M4 5a8 3 0 1 0 16 0a8 3 0 1 0-16 0v14a8 3 0 0 0 16 0V5M4 12a8 3 0 0 0 16 0",
  },
  {
    id: "deploy", title: "Cloud & deployment", label: "CI/CD",
    description: "I package services with Docker and automate deployments to AWS using Kubernetes and CI/CD pipelines.",
    icon: "M6 18a5 5 0 0 1 0-10a7 7 0 0 1 13 2a4 4 0 0 1 0 8M12 22V11m-4 4 4-4 4 4",
  },
];

// Deployment is a separate event. The request returns along the same three links.
const journey = [
  ["deploy", "backend", "Deployment"],
  ["client", "security", "Request"],
  ["security", "backend", "Request"],
  ["backend", "database", "Query"],
  ["database", "backend", "Result"],
  ["backend", "security", "Response"],
  ["security", "client", "Response"],
];

function connections(board) {
  const [client, security, backend, database, deploy] = nodes.map(({ id }) => {
    const card = board.querySelector("." + id);
    const { offsetLeft: x, offsetTop: y, offsetWidth: w, offsetHeight: h } = card;
    return { x, y, right: x + w, bottom: y + h, cx: x + w / 2, cy: y + h / 2 };
  });
  const vertical = client.y !== security.y;
  const link = (a, b) => vertical
    ? `M${a.cx} ${a.bottom} V${b.y}`
    : `M${a.right} ${a.cy} H${b.x}`;
  const release = vertical
    ? `M${deploy.x} ${deploy.cy} H6 V${backend.cy} H${backend.x}`
    : `M${deploy.right - 44} ${deploy.y} V${(backend.bottom + deploy.y) / 2} H${backend.x + 44} V${backend.bottom}`;
  return [release, link(client, security), link(security, backend),
    `M${backend.cx} ${backend.bottom} V${database.y}`];
}

export default function Service() {
  const board = useRef(null);
  const [paths, setPaths] = useState([]);
  const [step, setStep] = useState(null);

  useEffect(() => {
    const element = board.current;
    const resize = new ResizeObserver(() => setPaths(connections(element)));
    resize.observe(element);
    element.querySelectorAll("article").forEach(card => resize.observe(card));

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    function play() {
      if (!visible || reduced.matches) {
        setStep(null);
        return;
      }
      setStep(0);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      play();
    });
    observer.observe(element);
    reduced.addEventListener("change", play);
    return () => {
      reduced.removeEventListener("change", play);
      observer.disconnect();
      resize.disconnect();
    };
  }, []);

  const [from, to, phase] = journey[step] ?? [];
  const edge = step > 3 ? 7 - step : step;
  const next = (step + 1) % journey.length;
  // Fade to rest when the next packet starts at an unrelated node.
  const endsFlow = to !== journey[next][0];
  const startsFlow = step === 0 || step === 1;

  return (
    <section id="Services" className="block">
      <div className="wrap">
        <div className="command">ls services/</div>
        <div className="row">
          <h2>What I Do</h2>
          {phase && <span className="phase" aria-hidden="true">{phase}</span>}
        </div>
        <div className="workflow" ref={board}>
          <svg className="wires" aria-hidden="true">
            {paths.map((path, index) => <path key={index} d={path} />)}
            {paths[edge] && (
              <path key={"packet" + step} d={paths[edge]} pathLength="100"
                className={step > 3 ? "packet returning" : "packet"} />
            )}
          </svg>
          {nodes.map(({ id, title, label, icon, description }) => (
            <article key={id} className={id}>
              {id === from && <i key={"out" + step} className={startsFlow ? "pulse start" : "pulse"} />}
              {id === to && (
                <i key={"in" + step} className={endsFlow ? "pulse arrival finish" : "pulse arrival"}
                  onAnimationEnd={() => setStep(next)} />
              )}
              <div className="row">
                <svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor"
                  strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={icon} />
                </svg>
                <span>{label}</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

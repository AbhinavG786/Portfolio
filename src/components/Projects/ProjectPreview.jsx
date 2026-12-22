const icons = {
  shield: "M12 2 3 6v5q0 7 9 11 9-4 9-11V6ZM8 12l3 3 5-6",
  people: "M12 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM2 21v-2a6 6 0 0 1 12 0v2M16 4a4 4 0 0 1 0 8m1 2q5 1 5 7",
  route: "M7 5h10a3.5 3.5 0 0 1 0 7H7a3.5 3.5 0 0 0 0 7h10M7 5a2 2 0 1 0-4 0 2 2 0 0 0 4 0M21 19a2 2 0 1 0-4 0 2 2 0 0 0 4 0",
  car: "M3 10l3-6h12l3 6v8H3ZM3 10h18M6 14h2m8 0h2M5 18v2m14-2v2",
  db: "M4 5a8 3 0 1 0 16 0a8 3 0 1 0-16 0v14a8 3 0 0 0 16 0V5M4 12a8 3 0 0 0 16 0",
  file: "M5 2h9l5 5v15H5ZM14 2v6h5M9 12h6m-6 4h6",
  client: "M2 4h20v13H2ZM8 21h8M12 17v4",
  server: "M3 3h18v7H3ZM3 14h18v7H3ZM6 6.5h2M6 17.5h2",
  video: "M3 4h18v16H3ZM10 8l6 4-6 4Z",
  scan: "M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6M8 10h.5m7 0h.5M9 15q3 2 6 0",
  json: "M9 3Q6 3 6 6v3q0 3-3 3 3 0 3 3v3q0 3 3 3M15 3q3 0 3 3v3q0 3 3 3-3 0-3 3v3q0 3-3 3",
  chat: "M3 4h18v13H9l-6 4ZM7 9h10M7 13h6",
  cart: "M2 3h3l3 12h11l3-9H6M10 20a1 1 0 1 1-2 0 1 1 0 1 1 2 0M19 20a1 1 0 1 1-2 0 1 1 0 1 1 2 0",
  pay: "M2 5h20v14H2ZM2 10h20M6 15h3",
  qr: "M3 3h6v6H3ZM15 3h6v6h-6ZM3 15h6v6H3ZM15 15h2v2h-2ZM21 15v6h-6",
};

function Diagram({ nodes }) {
  const fork = nodes.length === 4;
  const links = fork
    ? ["M68 78H128", "M173 78H211V37H249", "M173 78H211V119H249"]
    : ["M68 78H137", "M182 78H251"];
  const positions = fork ? [[46, 78], [151, 78], [272, 37], [272, 119]] : [[46, 78], [160, 78], [274, 78]];
  return (
    <svg className="diagram" viewBox="0 0 320 170" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path className="wire" strokeDasharray="3 5" d={links.join(" ")} />
      <path d={fork ? "M118 74l5 4-5 4M239 33l5 4-5 4M239 115l5 4-5 4" : "M127 74l5 4-5 4M241 74l5 4-5 4"} />
      {links.map((path, i) => (
        <path key={path} className="signal" d={path} pathLength="100"
          style={{ "--delay": i === 0 ? ".15s" : ".95s" }} />
      ))}
      {nodes.map(([icon, label], i) => (
        <g key={i} transform={"translate(" + positions[i].join(" ") + ")"} className={i === 1 ? "hub" : ""}>
          <rect x="-22" y="-22" width="44" height="44" rx="11"
            style={{ "--delay": Math.min(i, 2) * 0.8 + "s" }} />
          <path d={icons[icon]} transform="translate(-12 -12)" />
          <text y="39" textAnchor="middle" stroke="none">{label}</text>
        </g>
      ))}
    </svg>
  );
}

export default function ProjectPreview({ project }) {
  const { label, image, mobile, diagram } = project;
  return (
    <div className="preview" aria-hidden="true">
      <div className="preview-bar"><i />{label}</div>
      <div className={mobile ? "visual mobile-shot" : "visual"}>
        {image && <img loading="lazy" src={image} alt="" />}
        {diagram && <Diagram nodes={diagram} />}
      </div>
    </div>
  );
}

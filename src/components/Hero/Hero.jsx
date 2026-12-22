import portrait from "../../assets/profilePic.jpeg";

export default function Hero() {
  return (
    <section id="Home">
      <div className="wrap terminal">
        <div className="titlebar" aria-hidden="true">
          <span className="lights" />
          abhinav@portfolio: ~
        </div>
        <div className="intro">
          <div>
            <div className="prompt" aria-hidden="true"><b>❯</b> whoami <i /></div>
            <h1>Abhinav Gupta<span>.</span></h1>
            <div className="role">Full Stack Developer</div>
            <p>I build APIs, distributed systems and developer tools in Go and TypeScript, with React and Next.js on the frontend.</p>
            <a href="#Contact" className="button">Contact Me <span aria-hidden="true">↗</span></a>
          </div>
          <div className="portrait">
            <img src={portrait} alt="Abhinav Gupta" fetchPriority="high" />
            <span aria-hidden="true">&lt;/&gt;</span>
            <span aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <ellipse cx="12" cy="5" rx="8" ry="3" />
                <path d="M4 5v14a8 3 0 0 0 16 0V5M4 12a8 3 0 0 0 16 0"/>
              </svg>
            </span>
            <span aria-hidden="true">{'{ }'}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

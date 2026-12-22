export default function About() {
  return (
    <section id="About" className="wrap block split">
      <div>
        <div className="command">cat about.md</div>
        <h2>About Me</h2>
      </div>
      <div>
        <p>I’m Abhinav Gupta, a full stack developer based in Noida. I like figuring out why a request takes seconds when it could take milliseconds.</p>
        <p>Most of my work is behind the scenes, from designing databases and building APIs to deploying services in the cloud. I also enjoy building the interfaces people use to interact with those systems.</p>
        <a className="button outline-button" href="/AbhinavResume.pdf" download>
          Download Resume
          <svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.8">
            <path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5" />
          </svg>
        </a>
      </div>
    </section>
  );
}

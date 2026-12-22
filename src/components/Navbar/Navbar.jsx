import { useEffect, useState } from "react";
import moon from "../../assets/darkmode.svg";
import sun from "../../assets/lightMode.svg";

const sections = ["Home", "About", "Services", "Projects"];

export default function Navbar({ toggleDark, dark }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(entry.target.id);
      }
    }, { rootMargin: "-20% 0px -70% 0px" });
    document.querySelectorAll("main section").forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header onKeyDown={e => { if (e.key === "Escape") setOpen(false); }}
      onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <div className="wrap bar">
        <span className="brand"><b aria-hidden="true">&gt;_</b> Abhinav</span>
        <button className="menu" aria-expanded={open} aria-controls="navigation"
          aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
          {open ? "×" : "☰"}
        </button>
        <nav id="navigation" className={open ? "expanded" : ""} onClick={() => setOpen(false)}>
          {sections.map(id => (
            <a href={"#" + id} key={id} aria-current={active === id ? "location" : undefined}>{id}</a>
          ))}
          <a href="/AbhinavResume.pdf" download>Resume</a>
          <a href="#Contact" className="button outline-button">Contact</a>
        </nav>
        <button className="theme" onClick={toggleDark} aria-label={dark ? "Use light theme" : "Use dark theme"}>
          <img src={dark ? sun : moon} alt="" />
        </button>
      </div>
    </header>
  );
}

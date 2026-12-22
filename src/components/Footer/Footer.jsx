import linkedin from "../../assets/linkedinlight.svg";
import github from "../../assets/githublight.svg";
import instagram from "../../assets/instagramlight.svg";
import twitter from "../../assets/twitterlight.svg";
import discord from "../../assets/discordlight.svg";

const links = [
  ["LinkedIn", linkedin, "https://www.linkedin.com/in/abhinav-gupta-3580a72aa"],
  ["GitHub", github, "https://github.com/AbhinavG786"],
  ["Instagram", instagram, "https://www.instagram.com/abhinavgupta5896/"],
  ["X", twitter, "https://x.com/AbhinavG_Dev"],
  ["Discord", discord, "https://discord.com/users/XpertBen#786"],
];

export default function Footer() {
  return (
    <footer className="wrap row">
      <div>
        <div className="brand"><b aria-hidden="true">&gt;_</b> Abhinav</div>
        <small>© {new Date().getFullYear()} All rights reserved.</small>
      </div>
      <div className="social">
        {links.map(([name, icon, url]) => (
          <a key={name} href={url} target="_blank" rel="noreferrer" title={name}>
            <img src={icon} alt={name} />
          </a>
        ))}
      </div>
    </footer>
  );
}

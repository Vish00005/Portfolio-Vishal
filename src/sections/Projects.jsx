import { projects } from "../data/content.js";
import { shotFor } from "../lib/shots.js";
import RevealText from "../components/RevealText.jsx";
import Fade from "../components/Fade.jsx";
import FloatCard from "../components/FloatCard.jsx";

const linkProps = (href) =>
  href && href !== "#" ? { target: "_blank", rel: "noopener noreferrer" } : {};

export default function Projects() {
  return (
    <section id="work">
      <RevealText text="Selected work" />
      {projects.map((p) => (
        <Fade className="proj" key={p.slug}>
          <FloatCard
            label={`${p.title} screenshot`}
            src={p.image || shotFor(p.slug)}
            alt={`${p.title} screenshot`}
          />
          <div>
            <span className="n">{p.tag}</span>
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
            <ul>
              {p.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className="chips">
              {p.stack.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
            <div className="links">
              <a href={p.live} {...linkProps(p.live)}>
                Live demo ↗
              </a>
              <a href={p.repo} {...linkProps(p.repo)}>
                GitHub ↗
              </a>
            </div>
          </div>
        </Fade>
      ))}
    </section>
  );
}

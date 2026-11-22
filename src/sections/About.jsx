import { profile, marquee, stats } from "../data/content.js";
import laptop from "../assets/vishal-laptop.jpg";
import Marquee from "../components/Marquee.jsx";
import FloatCard from "../components/FloatCard.jsx";
import RevealText from "../components/RevealText.jsx";
import Fade from "../components/Fade.jsx";
import Stat from "../components/Stat.jsx";

export default function About() {
  return (
    <section id="about">
      <Marquee items={marquee} />
      <div className="about">
        <FloatCard
          ratio="1/1"
          label="Second photo"
          src={
            "https://res.cloudinary.com/ddglanrrg/image/upload/v1795342374/vishal-laptop_qh6zo1.jpg"
          }
          alt="Vishal Khimsuriya working on his laptop"
        />
        <div>
          <RevealText text="A developer who ships." />
          <Fade as="p" style={{ color: "var(--mut)" }}>
            {profile.about}
          </Fade>
          <Fade className="stats">
            {stats.map((s, i) => (
              <Stat
                key={s.label}
                n={s.n}
                d={s.d}
                label={s.label}
                delay={i * 110}
              />
            ))}
          </Fade>
        </div>
      </div>
    </section>
  );
}

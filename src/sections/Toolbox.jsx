import { skills } from '../data/content.js';
import RevealText from '../components/RevealText.jsx';
import Fade from '../components/Fade.jsx';

export default function Toolbox() {
  return (
    <section>
      <RevealText text="Toolbox" />
      <Fade className="skills">
        {skills.map((skill, i) => (
          <Fade as="span" key={skill} delay={i * 110}>
            {skill}
          </Fade>
        ))}
      </Fade>
    </section>
  );
}

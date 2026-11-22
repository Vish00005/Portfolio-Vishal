import { experience } from '../data/content.js';
import RevealText from '../components/RevealText.jsx';
import Fade from '../components/Fade.jsx';

export default function Experience() {
  return (
    <section id="exp">
      <RevealText text="Experience & education" />
      {experience.map((item) => (
        <Fade className="row" key={item.title}>
          <div>
            <b>{item.title}</b>
            <br />
            <small>{item.sub}</small>
          </div>
          <small>{item.meta}</small>
        </Fade>
      ))}
    </section>
  );
}

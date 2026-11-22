import { moreProjects } from '../data/content.js';
import RevealText from '../components/RevealText.jsx';
import Card from '../components/Card.jsx';

export default function MoreProjects() {
  return (
    <section>
      <RevealText text="More projects" />
      <div className="grid">
        {moreProjects.map((p, i) => (
          <Card key={p.title} delay={i * 110}>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
            <div className="chips">
              {p.stack.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

import { services } from '../data/content.js';
import RevealText from '../components/RevealText.jsx';
import Card from '../components/Card.jsx';

export default function Services() {
  return (
    <section>
      <RevealText text="What I do" />
      <div className="grid">
        {services.map((s, i) => (
          <Card key={s.title} delay={i * 110}>
            <em>{String(i + 1).padStart(2, '0')}</em>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}

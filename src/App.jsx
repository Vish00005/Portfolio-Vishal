import { AppProvider, useApp } from './context/AppContext.jsx';
import useAnchorScroll from './hooks/useAnchorScroll.js';
import ProgressBar from './components/ProgressBar.jsx';
import Cursor from './components/Cursor.jsx';
import Island from './components/Island.jsx';
import Hero from './components/Hero.jsx';
import Deck from './components/Deck.jsx';
import About from './sections/About.jsx';
import Services from './sections/Services.jsx';
import Projects from './sections/Projects.jsx';
import MoreProjects from './sections/MoreProjects.jsx';
import Experience from './sections/Experience.jsx';
import Toolbox from './sections/Toolbox.jsx';
import Contact from './sections/Contact.jsx';

function Page() {
  const { markReady } = useApp();
  useAnchorScroll();

  return (
    <>
      <ProgressBar />
      <Cursor />
      <Island />
      <Hero onIntroDone={markReady} />
      <Deck>
        <About />
        <Services />
        <Projects />
        <MoreProjects />
        <Experience />
        <Toolbox />
        <Contact />
      </Deck>
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Page />
    </AppProvider>
  );
}

import { Hero } from './components/Hero';
import { Nav } from './components/Nav';
import { Introduction } from './components/Introduction';
import { Academics } from './components/Academics';
import { BeyondClassroom } from './components/BeyondClassroom';
import { LifeAtMoiTea } from './components/LifeAtMoiTea';
import { Facilities } from './components/Facilities';
import { Achievements } from './components/Achievements';
import { Admissions } from './components/Admissions';
import { NewsEvents } from './components/NewsEvents';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="app min-h-screen flex flex-col bg-ivory text-charcoal">
      <Nav />
      <main className="flex-grow">
        <Hero />
        <Introduction />
        <Academics />
        <BeyondClassroom />
        <LifeAtMoiTea />
        <Facilities />
        <Achievements />
        <Admissions />
        <NewsEvents />
      </main>
      <Footer />
    </div>
  );
}

export default App;
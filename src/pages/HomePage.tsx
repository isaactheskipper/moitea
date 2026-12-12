import { About } from '../sections/About';
import { Academics } from '../sections/Academics';
import { Achievements } from '../sections/Achievements';
import { Admissions } from '../sections/Admissions';
import { Facilities } from '../sections/Facilities';
import { Hero } from '../sections/Hero';
import { News } from '../sections/News';
import { Pathways } from '../sections/Pathways';
import { StudentLife } from '../sections/StudentLife';

export function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Academics />
      <Pathways />
      <StudentLife />
      <Facilities />
      <Achievements />
      <Admissions />
      <News />
    </>
  );
}

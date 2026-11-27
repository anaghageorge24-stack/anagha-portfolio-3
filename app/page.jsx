import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Details from '@/components/Details';
import Projects from '@/components/Projects';
import Seasons from '@/components/Seasons';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Details />
        <Projects />
        <Seasons />
        <Skills />
        <Contact />
      </main>
    </>
  );
}

import Hero from "../sections/Hero";
import About from "../sections/About";
import Experience from "../sections/Experience";
import Skills from "../sections/Skills";
import Services from "../sections/Services";
import Projects from "../sections/Projects";
import WhyChooseMe from "../sections/WhyChooseMe";
import Gallery from "../sections/Gallery";
import Education from "../sections/Education";
import ServiceAreas from "../sections/ServiceAreas";
import Reviews from "../sections/Reviews";
import Contact from "../sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Services />
      <Projects />
      <WhyChooseMe />
      <Gallery />
      <Education />
      <ServiceAreas />
      <Reviews />
      <Contact />
    </>
  );
}

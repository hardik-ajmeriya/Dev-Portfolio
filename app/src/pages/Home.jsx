import Hero from '../components/home/Hero';
import Services, { Kinds } from '../components/home/Services';
import HowItWorks from '../components/home/HowItWorks';
import Projects from '../components/home/Projects';
import Prices from '../components/home/Prices';
import About from '../components/home/About';
import Faq from '../components/home/Faq';
import ContactCta from '../components/home/ContactCta';
import Contact from '../components/sections/Contact';

/**
 * The homepage, in the "flow-line" design (see the canvas mockup).
 * Order: what it is (Hero) → who it's for → what I build → how it works →
 * proof → prices → who I am → questions → contact. The detailed enquiry form
 * stays at the very end for visitors who prefer email to WhatsApp.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <Kinds />
      <Services />
      <HowItWorks />
      <Projects />
      <Prices />
      <About />
      <Faq />
      <ContactCta />
      <Contact id="enquiry" />
    </>
  );
}

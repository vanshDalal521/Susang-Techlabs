import ScrollProgress from './components/ScrollProgress.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';
import Hero from './sections/Hero.jsx';
import Process from './sections/Process.jsx';
import Services from './sections/Services.jsx';
import Industries from './sections/Industries.jsx';
import Why from './sections/Why.jsx';
import CtaBanner from './sections/CtaBanner.jsx';
import Contact from './sections/Contact.jsx';

export default function App() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Process />
        <Services />
        <Industries />
        <Why />
        <CtaBanner />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

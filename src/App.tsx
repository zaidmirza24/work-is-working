import Navbar from './components/Navbar';
import Preloader from './components/Preloader';
import Hero from './components/Hero';
import LocationsMarquee from './components/LocationsMarquee';
import Listings from './components/Listings';
import Lifestyle from './components/Lifestyle';
import Spotlight from './components/Spotlight';
import Counsel from './components/Counsel';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-ink-950">
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <LocationsMarquee />
        <Listings />
        <Spotlight />
        <Lifestyle />
        <Counsel />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

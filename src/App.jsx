import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import AboutSection from './components/AboutSection';
import TeamSection from './components/TeamSection';
import ReviewsSection from './components/ReviewsSection';
import LocationSection from './components/LocationSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MenuSection />
        <AboutSection />
        <TeamSection />
        <ReviewsSection />
        <LocationSection />
      </main>
      <Footer />
    </>
  );
}

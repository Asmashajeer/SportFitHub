import Header from '../components/layout/Header';
import HeroSection from '../features/home/HeroSection';
import {
  SportsSection,
  FitnessSection,
  
} from '../features/home/ContentSection';
import Footer from '../components/layout/Footer';
const HomePage = () => {
  return (
    <div>
      <Header />
      <main>
        <HeroSection />
        <SportsSection />
        <div className="mx-auto my-8 h-px  w-40 bg-green-600/40 rounded-full" />
        <FitnessSection />
        
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;

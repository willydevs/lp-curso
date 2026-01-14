import { Hero } from './sections/Hero';
import { Benefits } from './sections/Benefits';
import { Sources } from './sections/Sources';
import { Curriculum } from './sections/Curriculum';
import { WhoIsItFor } from './sections/WhoIsItFor';
import { Pricing } from './sections/Pricing';
import { FAQ } from './sections/FAQ';
import { Footer } from './sections/Footer';
import { FloatingCTA } from './FloatingCTA';

function App() {
  return (
    <main className="bg-background min-h-screen text-gray-100 selection:bg-primary/30 selection:text-white">
      <Hero />
      <Benefits />
      <Sources />
      <Curriculum />
      <WhoIsItFor />
      <Pricing />
      <FAQ />
      <Footer />
      <FloatingCTA />
    </main>
  );
}

export default App;

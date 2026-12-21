import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CategoriesSection } from './components/CategoriesSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { PhotoLightbox } from './components/PhotoLightbox';
import { ScrollProgressBar } from './components/ScrollProgressBar';

export default function App() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col army-tricolor-bg text-on-surface">
      <ScrollProgressBar />
      <Header />

      <main className="flex-1">
        <HeroSection
          currentIndex={heroIndex}
          onChangeIndex={setHeroIndex}
          onOpenLightbox={openLightbox}
        />
        <CategoriesSection />
        <LocationSection onOpenStorefrontPhoto={() => openLightbox(1)} />
      </main>

      <Footer />

      <PhotoLightbox
        isOpen={lightboxOpen}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
        onChangeIndex={(index) => {
          setLightboxIndex(index);
          setHeroIndex(index);
        }}
      />
    </div>
  );
}

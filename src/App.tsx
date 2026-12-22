import { useState } from 'react';
import { AmbientBackground } from './components/AmbientBackground';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { GallerySection } from './components/GallerySection';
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
    <div id="top" className="relative isolate min-h-screen flex flex-col text-on-surface">
      <AmbientBackground />
      <ScrollProgressBar />
      <Header />

      <main className="relative z-10 flex-1">
        <HeroSection
          currentIndex={heroIndex}
          onChangeIndex={setHeroIndex}
          onOpenLightbox={openLightbox}
          isPaused={lightboxOpen}
        />
        <GallerySection onSelectPhoto={openLightbox} />
        <CategoriesSection />
        <LocationSection onOpenStorefrontPhoto={() => openLightbox(1)} />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>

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

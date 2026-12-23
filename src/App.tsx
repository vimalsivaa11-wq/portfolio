import { useState } from 'react';
import type { CaseStudy } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ClientsStrip } from './components/ClientsStrip';
import { PerformanceStrip } from './components/PerformanceStrip';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { SocialSection } from './components/SocialSection';
import { PosterStudio } from './components/PosterStudio';
import { ServicesSection } from './components/ServicesSection';
import { AboutExperienceSection } from './components/AboutExperienceSection';
import { ToolsEducationSection } from './components/ToolsEducationSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactFooter } from './components/ContactFooter';
import { CaseStudyDialog } from './components/CaseStudyDialog';
import { ImageLightbox, type LightboxItem } from './components/ImageLightbox';

export function App() {
  const [activeStudy, setActiveStudy] = useState<{
    study: CaseStudy;
    proofIdx: number;
  } | null>(null);
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <ClientsStrip />
        <PerformanceStrip />
        <CaseStudiesSection
          onSelectCase={(study, proofIdx = 0) => setActiveStudy({ study, proofIdx })}
        />
        <SocialSection onZoom={setLightboxItem} />
        <PosterStudio onZoom={setLightboxItem} paused={lightboxItem !== null} />
        <ServicesSection />
        <AboutExperienceSection />
        <ToolsEducationSection />
        <TestimonialsSection />
        <ContactFooter />
      </main>

      <CaseStudyDialog
        study={activeStudy?.study ?? null}
        initialProofIdx={activeStudy?.proofIdx ?? 0}
        onClose={() => setActiveStudy(null)}
      />

      <ImageLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </>
  );
}

export default App;

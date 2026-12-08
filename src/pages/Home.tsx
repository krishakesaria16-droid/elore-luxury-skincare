import React from 'react';
import { PageTransition } from '../components/PageTransition';
import { HeroSection } from '../components/HeroSection';
import { BrandStory } from '../components/BrandStory';
import { ProductGrid } from '../components/ProductGrid';
import { EditorialCampaign } from '../components/EditorialCampaign';
import { IngredientSection } from '../components/IngredientSection';
import { RitualSection } from '../components/RitualSection';
import { Testimonials } from '../components/Testimonials';
import { JournalSection } from '../components/JournalSection';
import { Newsletter } from '../components/Newsletter';

export const Home: React.FC = () => {
  return (
    <PageTransition>
      <HeroSection />
      <BrandStory />
      <ProductGrid />
      <EditorialCampaign />
      <IngredientSection />
      <RitualSection />
      <Testimonials />
      <JournalSection />
      <Newsletter />
    </PageTransition>
  );
};

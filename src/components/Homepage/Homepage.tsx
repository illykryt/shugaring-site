'use client';

import { styled } from 'styled-components';

import type { PriceGroup } from '@/types/pricing';

import { AboutSection } from './AboutSection';
import { AdvantagesSection } from './AdvantagesSection';
import { Banner } from './Banner';
import { HeroSection } from './HeroSection';
import { LocationSection } from './LocationSection';
import { PricingSection } from './PricingSection';
import { SpecialistSection } from './SpecialistSection';
import { TargetSection } from './TargetSection';
import { TestimonialsSection } from './TestimonialsSection';
import { TipsSection } from './TipsSection';

const Container = styled.div`
  display: flex;
  flex-direction: column;
`;

type HomepageProps = {
  priceGroups: PriceGroup[];
};

export const Homepage = ({ priceGroups }: HomepageProps) => {
  return (
    <Container>
      <HeroSection />
      <Banner />
      <AboutSection />
      <SpecialistSection />
      <TargetSection />
      <AdvantagesSection />
      <PricingSection priceGroups={priceGroups} />
      <TipsSection />
      <TestimonialsSection />
      <LocationSection />
    </Container>
  );
};

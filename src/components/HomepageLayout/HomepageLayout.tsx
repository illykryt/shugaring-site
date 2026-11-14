'use client';

import { styled } from 'styled-components';

import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';

const HomepageLayoutContainer = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  overflow-x: clip;
`;

interface HomepageLayoutProps {
  children: React.ReactNode;
}

export const HomepageLayout = ({ children }: HomepageLayoutProps) => {
  return (
    <HomepageLayoutContainer>
      <Header />
      {children}
      <Footer />
    </HomepageLayoutContainer>
  );
};

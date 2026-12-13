import Image from 'next/image';
import { styled } from 'styled-components';

import heroImage from '@/assets/images/hero.webp';

const HeroSectionContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: calc(100vh - 72px);
`;

const StyledImage = styled(Image)`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

export const HeroSection = () => {
  return (
    <HeroSectionContainer>
      <StyledImage
        src={heroImage}
        alt="Гладенька шкіра ніг після шугарингу — студія епіляції Epilstudio в Києві"
        preload
      />
    </HeroSectionContainer>
  );
};

import NextImage from 'next/image';
import { styled } from 'styled-components';

import AboutImage from '@/assets/images/about.jpg';
import { Container } from '@/components/Container';
import { media } from '@/styles/theme';

const StyledContainer = styled(Container)`
  justify-content: flex-end;
  padding-left: ${({ theme }) => theme.spacing.xl};

  ${media.lg`
    justify-content: center;
    padding-left: 0;
    padding-inline: ${({ theme }) => theme.spacing.xl};
  `}
`;

const Wrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.lg};
  max-width: ${({ theme }) => theme.container.maxWidthMd};
  width: 100%;

  ${media.lg`
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: ${({ theme }) => theme.spacing.xl};
  `}
`;

const ImageWrapper = styled.div`
  position: relative;
  width: 100%;
  max-width: 562px;
  aspect-ratio: 1 / 1;
`;

const Square = styled.div`
  position: absolute;
  bottom: -8.54%;
  right: -8.54%;
  width: 71.17%;
  aspect-ratio: 1 / 1;
  background-color: ${({ theme }) => theme.colors.accentSoft};
  z-index: 0;
`;

const StyledNextImage = styled(NextImage)`
  object-fit: cover;
  z-index: 1;
`;

const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
  max-width: 550px;

  ${media.lg`
    max-width: 100%;
  `}
`;

const Title = styled.h2`
  font-family: ${({ theme }) => theme.fonts.tenorSans};
  font-size: ${({ theme }) => theme.fontSize.heading.h2};
  color: ${({ theme }) => theme.colors.headerText};
  font-weight: ${({ theme }) => theme.fontWeight.regular};
`;

const Description = styled.p`
  font-family: ${({ theme }) => theme.fonts.noirPro};
  font-size: ${({ theme }) => theme.fontSize.text.base};
  color: ${({ theme }) => theme.colors.textPrimary};
  font-weight: ${({ theme }) => theme.fontWeight.light};
`;

export const AboutSection = () => {
  return (
    <StyledContainer>
      <Wrapper>
        <ContentWrapper>
          <Title>Найкращий час — це час для себе</Title>

          <Description>
            Гладка шкіра — це не розкіш, а турбота про себе. У моїй студії ви відчуєте, що епіляція
            може бути комфортною, делікатною і майже безболісною.
          </Description>

          <Description>
            Я працюю з матеріалами преміум-класу та підбираю техніку індивідуально під вашу шкіру.
            Використовую тільки одноразові матеріали, дотримуюсь всіх норм стерильності. Після
            процедури шкіра залишається гладкою 3-4 тижні, а з кожним разом волосся стає тоншим і
            світлішим.
          </Description>
        </ContentWrapper>

        <ImageWrapper>
          <StyledNextImage
            src={AboutImage}
            alt="Гладенька шкіра в зоні бікіні після шугарингу — біла лілія"
            fill
            sizes="(max-width: 1023px) 90vw, 562px"
          />
          <Square />
        </ImageWrapper>
      </Wrapper>
    </StyledContainer>
  );
};

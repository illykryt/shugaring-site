import NextImage from 'next/image';
import { styled } from 'styled-components';

import SpecialistImage from '@/assets/images/specialist.jpg';
import { Container } from '@/components/Container';
import { media } from '@/styles/theme';

const StyledContainer = styled(Container)`
  padding-right: ${({ theme }) => theme.spacing.xl};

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
    flex-direction: column-reverse;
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
  padding-left: ${({ theme }) => theme.spacing.xl};
`;

const Square = styled.div`
  position: absolute;
  bottom: -8.54%;
  left: -8.54%;
  width: 71.17%;
  aspect-ratio: 1 / 1;
  background-color: ${({ theme }) => theme.colors.primaryMain};
  z-index: 0;
`;

const StyledNextImage = styled(NextImage)`
  width: 100%;
  height: 100%;
  object-fit: cover;
  position: relative;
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

const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.base};
`;

const ListItem = styled.li`
  font-family: ${({ theme }) => theme.fonts.noirPro};
  font-size: ${({ theme }) => theme.fontSize.text.base};
  color: ${({ theme }) => theme.colors.textPrimary};
  font-weight: ${({ theme }) => theme.fontWeight.light};
`;

export const SpecialistSection = () => {
  return (
    <StyledContainer id="about">
      <Wrapper>
        <ImageWrapper>
          <StyledNextImage
            src={SpecialistImage}
            alt="Майстер шугарингу та воскової епіляції Epilstudio"
            fill
            sizes="(max-width: 1023px) 90vw, 562px"
          />
          <Square />
        </ImageWrapper>

        <ContentWrapper>
          <Description>
            Майстер в справі депіляції більше 7 років. Для мене важливо, щоб ви відчували себе
            комфортно і безпечно. Епіляція — це інтимна процедура, і я створюю атмосферу довіри та
            делікатності.
          </Description>

          <Title>Мій підхід:</Title>

          <List>
            <ListItem>Працюю в темпі, який вам зручний — без поспіху.</ListItem>
            <ListItem>Використовую правильну техніку для мінімуму больових відчуттів.</ListItem>
            <ListItem>Дотримуюсь повної стерильності — всі матеріали одноразові.</ListItem>
            <ListItem>Підбираю індивідуальний догляд для вашої шкіри.</ListItem>
            <ListItem>Гарантую конфіденційність.</ListItem>
          </List>
        </ContentWrapper>
      </Wrapper>
    </StyledContainer>
  );
};

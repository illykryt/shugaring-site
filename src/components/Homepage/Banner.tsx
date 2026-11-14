'use client';

import { styled } from 'styled-components';

const BannerContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  height: 271px;
`;

const BannerContent = styled.div`
  position: absolute;
  left: 32px;
  right: 32px;
  bottom: 108px;
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 28px;
  background-color: ${({ theme }) => theme.colors.primaryMain};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  min-height: 424px;
  max-width: 976px;
  width: auto;
  padding: ${({ theme }) => theme.spacing.lg} 120px;
  padding-bottom: ${({ theme }) => theme.spacing.xxl};
`;

const MainTitle = styled.h1`
  font-family: ${({ theme }) => theme.fonts.tenorSans};
  font-weight: ${({ theme }) => theme.fontWeight.regular};
  font-size: ${({ theme }) => theme.fontSize.heading.h1};
  color: ${({ theme }) => theme.colors.textPrimary};
  line-height: 1;
  text-align: center;
  text-wrap: auto;
`;

const Subtitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.tenorSans};
  font-weight: ${({ theme }) => theme.fontWeight.regular};
  font-size: ${({ theme }) => theme.fontSize.heading.h2};
  color: ${({ theme }) => theme.colors.headerText};
  line-height: 1;
  text-align: center;
`;

const Description = styled.p`
  font-family: ${({ theme }) => theme.fonts.noirPro};
  font-weight: ${({ theme }) => theme.fontWeight.regular};
  font-size: ${({ theme }) => theme.fontSize.text.base};
  color: ${({ theme }) => theme.colors.headerText};
  text-align: center;
`;

const Button = styled.button`
  all: unset;
  font-family: ${({ theme }) => theme.fonts.noirPro};
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  bottom: calc(-56px / 2);
  background-color: ${({ theme }) => theme.colors.accentSoft};
  color: ${({ theme }) => theme.colors.background};
  border-radius: 12px;
  height: 56px;
  font-size: ${({ theme }) => theme.fontSize.text.md};
  font-weight: ${({ theme }) => theme.fontWeight.medium};
  max-width: 294px;
  width: 100%;
  text-align: center;
  cursor: pointer;
  text-transform: uppercase;
  transition: background-color ${({ theme }) => theme.transition.default};

  &:hover {
    background-color: ${({ theme }) => theme.colors.hover.accentSoft};
  }
`;

export const Banner = () => {
  return (
    <BannerContainer>
      <BannerContent>
        <MainTitle>ПРОФЕСІЙНА ЕПІЛЯЦІЯ В КИЄВІ</MainTitle>
        <Subtitle>Делікатна епіляція без зайвого стресу!</Subtitle>
        <Description>
          Шугаринг і воскова епіляція від досвідченого майстра. Працюю з якісними матеріалами,
          дотримуюсь стерильності та створюю атмосферу комфорту.
        </Description>

        <Button>Зв&apos;язатися зі мною</Button>
      </BannerContent>
    </BannerContainer>
  );
};

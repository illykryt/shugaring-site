'use client';

import { styled } from 'styled-components';

import { site } from '@/config/site';
import { useScrollToSection } from '@/hooks/useScrollToSection';
import { media } from '@/styles/helpers/media';

const BannerContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  height: 271px;

  ${media.md`
    height: auto;
    margin-top: -64px;
    padding-inline: 16px;
    padding-bottom: 28px;
  `}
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

  ${media.lg`
    padding-inline: 48px;
  `}

  ${media.md`
    position: relative;
    left: auto;
    right: auto;
    bottom: auto;
    width: 100%;
    min-height: 0;
    gap: 16px;
    padding: 32px 20px 52px;
  `}
`;

const MainTitle = styled.h1`
  font-family: ${({ theme }) => theme.fonts.tenorSans};
  font-weight: ${({ theme }) => theme.fontWeight.regular};
  font-size: ${({ theme }) => theme.fontSize.heading.h1};
  color: ${({ theme }) => theme.colors.textPrimary};
  line-height: 1;
  text-align: center;
  text-wrap: balance;

  ${media.md`
    font-size: clamp(24px, 7.5vw, 34px);
    line-height: 1.1;
    overflow-wrap: normal;
  `}
`;

const Subtitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.tenorSans};
  font-weight: ${({ theme }) => theme.fontWeight.regular};
  font-size: ${({ theme }) => theme.fontSize.heading.h2};
  color: ${({ theme }) => theme.colors.headerText};
  line-height: 1;
  text-align: center;

  ${media.md`
    font-size: 22px;
    line-height: 1.2;
  `}
`;

const Description = styled.p`
  font-family: ${({ theme }) => theme.fonts.noirPro};
  font-weight: ${({ theme }) => theme.fontWeight.regular};
  font-size: ${({ theme }) => theme.fontSize.text.base};
  color: ${({ theme }) => theme.colors.headerText};
  text-align: center;

  ${media.md`
    font-size: 15px;
  `}
`;

const Button = styled.a`
  all: unset;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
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

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.textPrimary};
    outline-offset: 3px;
  }

  ${media.md`
    height: 52px;
    bottom: -26px;
    width: calc(100% - 40px);
    font-size: 16px;
  `}
`;

export const Banner = () => {
  const scrollToSection = useScrollToSection();

  // Phones and tablets dial straight away via the tel: link. A computer with a
  // mouse usually can't place a call, so there we scroll to the contacts block
  // (phone, Telegram, Instagram, address) instead.
  const handleContactClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (canHover) scrollToSection(event, 'contacts');
  };

  return (
    <BannerContainer>
      <BannerContent>
        <MainTitle>ПРОФЕСІЙНА ЕПІЛЯЦІЯ В КИЄВІ</MainTitle>
        <Subtitle>Делікатна епіляція без зайвого стресу!</Subtitle>
        <Description>
          Шугаринг і воскова епіляція від досвідченого майстра. Працюю з якісними матеріалами,
          дотримуюсь стерильності та створюю атмосферу комфорту.
        </Description>

        <Button
          href={`tel:${site.phone}`}
          onClick={handleContactClick}
          aria-label={`Зв'язатися зі мною: ${site.phoneDisplay}`}
        >
          Зв&apos;язатися зі мною
        </Button>
      </BannerContent>
    </BannerContainer>
  );
};

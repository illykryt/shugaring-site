'use client';

import { styled } from 'styled-components';

import { Navigation } from '@/components/Navigation';

const HeaderContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.md} clamp(16px, 5vw, 80px);
  background-color: ${({ theme }) => theme.colors.accentSoft};
  height: 72px;
`;

const Logo = styled.div`
  flex-shrink: 0;
  outline: 1px solid ${({ theme }) => theme.colors.background};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  padding: clamp(4px, 1vw, 10px) clamp(10px, 1.6vw, 18px);
`;

const LogoText = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.tenorSans};
  font-size: clamp(13px, 1.4vw + 0.4rem, ${({ theme }) => theme.fontSize.text.md});
  font-weight: ${({ theme }) => theme.fontWeight.regular};
  line-height: 1.15;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  white-space: nowrap;
  color: ${({ theme }) => theme.colors.background};
`;

export const Header = () => {
  return (
    <HeaderContainer>
      <Logo>
        <LogoText>СТУДІЯ ГЛАДЕНЬКОЇ ШКІРИ</LogoText>
      </Logo>

      <Navigation />
    </HeaderContainer>
  );
};

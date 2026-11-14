'use client';

import { AnimatePresence, motion } from 'motion/react';
import React, { useEffect, useState } from 'react';
import { css, styled } from 'styled-components';

import { Link } from '@/components/Link';
// import { ThemeSwitcher } from '@/components/ThemeSwitcher';
import { useScrollToSection } from '@/hooks/useScrollToSection';
import { media } from '@/styles/helpers/media';
import { theme } from '@/styles/theme';

import { navigationList } from './config/navigationList';

const NavigationContainer = styled.nav`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.lg};
  height: 100%;
`;

/* ---- Desktop inline menu (hidden once we hit the xl breakpoint) ---- */

const DesktopMenu = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.lg};
  height: 100%;

  ${media.xl`
    display: none;
  `}
`;

const NavigationList = styled.ul`
  display: flex;
  gap: ${({ theme }) => theme.spacing.sm};
  height: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
`;

const NavigationItem = styled.li`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
`;

const StyledLink = styled(Link)`
  display: flex;
  align-items: center;
  font-family: ${({ theme }) => theme.fonts.noirPro};
  font-size: ${({ theme }) => theme.fontSize.text.base};
  color: ${({ theme }) => theme.colors.background};
  line-height: 19px;
  height: 100%;
  transition: color ${({ theme }) => theme.transition.default};
  padding-inline: ${({ theme }) => theme.spacing.sm};

  &:hover {
    color: ${({ theme }) => theme.colors.hover.background};
  }
`;

/* ---- Burger trigger (shown only from xl down) ---- */

const Burger = styled.button`
  display: none;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: none;
  background-color: transparent;
  color: ${({ theme }) => theme.colors.background};
  cursor: pointer;

  ${media.xl`
    display: inline-flex;
  `}

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.background};
    outline-offset: 2px;
    border-radius: ${({ theme }) => theme.borderRadius.sm};
  }
`;

const BurgerLines = styled.span<{ $open: boolean }>`
  position: relative;
  display: block;
  width: 26px;
  height: 18px;

  span {
    position: absolute;
    left: 0;
    width: 100%;
    height: 2px;
    border-radius: 2px;
    background-color: currentColor;
    transition:
      top ${({ theme }) => theme.transition.default},
      transform ${({ theme }) => theme.transition.default},
      opacity ${({ theme }) => theme.transition.fast};
  }

  span:nth-child(1) {
    top: 0;
  }
  span:nth-child(2) {
    top: 8px;
  }
  span:nth-child(3) {
    top: 16px;
  }

  ${({ $open }) =>
    $open &&
    css`
      span:nth-child(1) {
        top: 8px;
        transform: rotate(45deg);
      }
      span:nth-child(2) {
        opacity: 0;
        transform: scaleX(0.4);
      }
      span:nth-child(3) {
        top: 8px;
        transform: rotate(-45deg);
      }
    `}
`;

/* ---- Off-canvas drawer + backdrop ---- */

const Backdrop = styled(motion.div)`
  position: fixed;
  inset: 0;
  background-color: rgba(62, 47, 40, 0.5);
  backdrop-filter: blur(2px);
  z-index: ${({ theme }) => theme.zIndex.modal};
`;

const Drawer = styled(motion.aside)`
  position: fixed;
  top: 0;
  right: 0;
  z-index: ${({ theme }) => theme.zIndex.popover};
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xl};
  width: min(320px, 85vw);
  height: 100dvh;
  padding: ${({ theme }) => theme.spacing.xl};
  background-color: ${({ theme }) => theme.colors.background};
  box-shadow: ${({ theme }) => theme.boxShadow.xl};
`;

const DrawerHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.md};
  padding-bottom: ${({ theme }) => theme.spacing.md};
  border-bottom: 1px solid ${({ theme }) => theme.colors.primaryMain};
`;

const DrawerTitle = styled.span`
  font-family: ${({ theme }) => theme.fonts.tenorSans};
  font-size: ${({ theme }) => theme.fontSize.text.md};
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.headerText};
`;

const CloseButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.half};
  background-color: ${({ theme }) => theme.colors.rewies};
  color: ${({ theme }) => theme.colors.headerText};
  cursor: pointer;
  transition:
    background-color ${({ theme }) => theme.transition.default},
    color ${({ theme }) => theme.transition.default},
    transform ${({ theme }) => theme.transition.fast};

  &:hover {
    background-color: ${({ theme }) => theme.colors.accentSoft};
    color: ${({ theme }) => theme.colors.background};
    transform: rotate(90deg);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accentSoft};
    outline-offset: 2px;
  }
`;

const DrawerList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
  margin: 0;
  padding: 0;
  list-style: none;
`;

const DrawerLink = styled(Link)`
  display: block;
  font-family: ${({ theme }) => theme.fonts.noirPro};
  font-size: ${({ theme }) => theme.fontSize.text.big};
  color: ${({ theme }) => theme.colors.textPrimary};
  padding: ${({ theme }) => theme.spacing.base} ${({ theme }) => theme.spacing.sm};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  transition:
    color ${({ theme }) => theme.transition.default},
    background-color ${({ theme }) => theme.transition.default};

  &:hover {
    color: ${({ theme }) => theme.colors.accentSoft};
    background-color: ${({ theme }) => theme.colors.rewies};
  }
`;

// const DrawerFooter = styled.div`
//   margin-top: auto;
//   display: flex;
//   align-items: center;
//   gap: ${({ theme }) => theme.spacing.sm};
//   padding: ${({ theme }) => theme.spacing.sm} 0;
//   border-radius: ${({ theme }) => theme.borderRadius.md};
// `;

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const Navigation = () => {
  const scrollToSection = useScrollToSection();
  const [open, setOpen] = useState(false);

  // Close the drawer if the viewport grows back to the desktop layout while it's
  // open. setOpen lives in the change listener (external event), not the effect
  // body, so it doesn't trigger a cascading render.
  useEffect(() => {
    const mediaQuery = window.matchMedia(`(min-width: ${theme.breakpoints.xl})`);
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    mediaQuery.addEventListener('change', handleChange);

    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Lock body scroll + close on Escape while the drawer is open.
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleNavigate = (event: React.MouseEvent, anchor: string) => {
    scrollToSection(event, anchor);
    setOpen(false);
  };

  return (
    <NavigationContainer>
      <DesktopMenu>
        <NavigationList>
          {navigationList.map((item) => (
            <NavigationItem key={item.anchor}>
              <StyledLink onClick={(event: React.MouseEvent) => handleNavigate(event, item.anchor)}>
                {item.label}
              </StyledLink>
            </NavigationItem>
          ))}
        </NavigationList>

        {/* <ThemeSwitcher /> */}
      </DesktopMenu>

      <Burger
        type="button"
        aria-label={open ? 'Закрити меню' : 'Відкрити меню'}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        <BurgerLines $open={open} aria-hidden="true">
          <span />
          <span />
          <span />
        </BurgerLines>
      </Burger>

      <AnimatePresence>
        {open && (
          <>
            <Backdrop
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
            />

            <Drawer
              key="drawer"
              id="mobile-navigation"
              role="dialog"
              aria-modal="true"
              aria-label="Меню навігації"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            >
              <DrawerHeader>
                <DrawerTitle>Меню</DrawerTitle>
                <CloseButton type="button" aria-label="Закрити меню" onClick={() => setOpen(false)}>
                  <CloseIcon />
                </CloseButton>
              </DrawerHeader>

              <DrawerList>
                {navigationList.map((item) => (
                  <li key={item.anchor}>
                    <DrawerLink
                      onClick={(event: React.MouseEvent) => handleNavigate(event, item.anchor)}
                    >
                      {item.label}
                    </DrawerLink>
                  </li>
                ))}
              </DrawerList>

              {/* <DrawerFooter>
                <ThemeSwitcher />
              </DrawerFooter> */}
            </Drawer>
          </>
        )}
      </AnimatePresence>
    </NavigationContainer>
  );
};

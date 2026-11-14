'use client';

import React, { useEffect, useRef } from 'react';
import { styled } from 'styled-components';

import { media } from '@/styles/helpers/media';
import { theme } from '@/styles/theme';

const StyledDialog = styled.dialog`
  position: fixed;
  inset: 0;
  width: calc(100% - ${({ theme }) => theme.spacing.xl});
  max-width: 560px;
  max-height: min(85vh, 720px);
  margin: auto;
  padding: 0;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  background-color: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.textPrimary};
  box-shadow: ${({ theme }) => theme.boxShadow.xl};
  overflow: hidden;

  /* Entrance/exit animation — works on the native <dialog> via discrete
     transitions, so we keep showModal()'s focus-trap + a11y for free. */
  opacity: 0;
  transform: translateY(20px) scale(0.96);
  transition:
    opacity ${({ theme }) => theme.transition.slow},
    transform ${({ theme }) => theme.transition.slow},
    overlay ${({ theme }) => theme.transition.slow} allow-discrete,
    display ${({ theme }) => theme.transition.slow} allow-discrete;

  &[open] {
    opacity: 1;
    transform: translateY(0) scale(1);
  }

  @starting-style {
    &[open] {
      opacity: 0;
      transform: translateY(20px) scale(0.96);
    }
  }

  &::backdrop {
    background-color: rgba(62, 47, 40, 0);
    backdrop-filter: blur(0px);
    transition:
      background-color ${({ theme }) => theme.transition.slow},
      backdrop-filter ${({ theme }) => theme.transition.slow},
      overlay ${({ theme }) => theme.transition.slow} allow-discrete,
      display ${({ theme }) => theme.transition.slow} allow-discrete;
  }

  &[open]::backdrop {
    background-color: rgba(62, 47, 40, 0.45);
    backdrop-filter: blur(4px);
  }

  @starting-style {
    &[open]::backdrop {
      background-color: rgba(62, 47, 40, 0);
      backdrop-filter: blur(0px);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    transition: opacity ${({ theme }) => theme.transition.default} allow-discrete;
    transform: none;

    &[open] {
      transform: none;
    }

    @starting-style {
      &[open] {
        transform: none;
      }
    }
  }
`;

const Inner = styled.div`
  display: flex;
  flex-direction: column;
  max-height: inherit;
`;

const Header = styled.div`
  position: relative;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.lg} ${({ theme }) => theme.spacing.xl};
  border-bottom: 1px solid ${({ theme }) => theme.colors.primaryMain};

  /* Brand accent bar across the top edge of the dialog. */
  &::before {
    content: '';
    position: absolute;
    inset: 0 0 auto;
    height: 4px;
    background: linear-gradient(
      90deg,
      ${({ theme }) => theme.colors.primaryMain},
      ${({ theme }) => theme.colors.accentSoft}
    );
  }

  ${media.md`
    padding: ${theme.spacing.md} ${theme.spacing.lg};
  `}
`;

const Title = styled.h3`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.tenorSans};
  font-size: ${({ theme }) => theme.fontSize.heading.h4};
  font-weight: ${({ theme }) => theme.fontWeight.regular};
  color: ${({ theme }) => theme.colors.headerText};

  ${media.md`
    font-size: ${theme.fontSize.heading.h5};
  `}
`;

const Body = styled.div`
  font-family: ${({ theme }) => theme.fonts.noirPro};
  font-size: ${({ theme }) => theme.fontSize.text.base};
  font-weight: ${({ theme }) => theme.fontWeight.light};
  line-height: 1.6;
  padding: ${({ theme }) => theme.spacing.xl};
  overflow-y: auto;
  overscroll-behavior: contain;

  /* Slim, on-brand scrollbar for the scrolling article. */
  scrollbar-width: thin;
  scrollbar-color: ${({ theme }) => theme.colors.accentSoft} transparent;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-thumb {
    background-color: ${({ theme }) => theme.colors.accentSoft};
    border-radius: ${({ theme }) => theme.borderRadius.sm};
  }

  ${media.md`
    padding: ${theme.spacing.lg};
  `}

  p,
  ul {
    margin: 0 0 ${({ theme }) => theme.spacing.md};
  }

  p:last-child,
  ul:last-child {
    margin-bottom: 0;
  }

  ul {
    padding-left: ${({ theme }) => theme.spacing.lg};
    list-style: disc;
  }

  li {
    margin-bottom: ${({ theme }) => theme.spacing.sm};
  }

  li::marker {
    color: ${({ theme }) => theme.colors.accentSoft};
  }

  li:last-child {
    margin-bottom: 0;
  }
`;

const CloseButton = styled.button`
  flex-shrink: 0;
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

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

type DialogProps = {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
};

export const Dialog = ({ open, onClose, title, children }: DialogProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Sync the imperative <dialog> open state with the `open` prop. showModal()
  // gives us focus-trapping, ESC-to-close and a real ::backdrop for free.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <StyledDialog
      ref={dialogRef}
      aria-labelledby={title ? 'dialog-title' : undefined}
      // Fires on ESC and on dialog.close(); keep React state in sync.
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={onClose}
      // Close when clicking the backdrop (clicks on it land on the dialog itself).
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      <Inner>
        <Header>
          {title ? <Title id="dialog-title">{title}</Title> : <span />}
          <CloseButton type="button" aria-label="Закрити" onClick={onClose}>
            <CloseIcon />
          </CloseButton>
        </Header>

        <Body>{children}</Body>
      </Inner>
    </StyledDialog>
  );
};

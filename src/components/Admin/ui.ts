'use client';

import { css, styled } from 'styled-components';

export const Page = styled.main`
  min-height: 100vh;
  background-color: ${({ theme }) => theme.colors.rewies};
  font-family: ${({ theme }) => theme.fonts.noirPro};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const Card = styled.section`
  background-color: ${({ theme }) => theme.colors.background};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  box-shadow: ${({ theme }) => theme.boxShadow.xs};
  padding: ${({ theme }) => theme.spacing.lg};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: ${({ theme }) => theme.spacing.md};
  }
`;

export const Input = styled.input`
  width: 100%;
  min-width: 0;
  height: 40px;
  padding: 0 ${({ theme }) => theme.spacing.base};
  border: 1px solid ${({ theme }) => theme.colors.primaryMain};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background-color: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.textPrimary};
  font-size: 15px;
  transition: border-color ${({ theme }) => theme.transition.default};

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.accentSoft};
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.headerText};
    opacity: 0.7;
  }
`;

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';

const buttonVariants = {
  primary: css`
    background-color: ${({ theme }) => theme.colors.textPrimary};
    color: ${({ theme }) => theme.colors.background};

    &:hover:not(:disabled) {
      background-color: ${({ theme }) => theme.colors.hover.textPrimary};
    }
  `,
  secondary: css`
    background-color: ${({ theme }) => theme.colors.primaryMain};
    color: ${({ theme }) => theme.colors.textPrimary};

    &:hover:not(:disabled) {
      background-color: ${({ theme }) => theme.colors.hover.primaryMain};
    }
  `,
  danger: css`
    background-color: transparent;
    color: #b3261e;
    border-color: rgba(179, 38, 30, 0.35);

    &:hover:not(:disabled) {
      background-color: rgba(179, 38, 30, 0.08);
    }
  `,
  ghost: css`
    background-color: transparent;
    color: ${({ theme }) => theme.colors.textPrimary};
    border-color: ${({ theme }) => theme.colors.primaryMain};

    &:hover:not(:disabled) {
      background-color: ${({ theme }) => theme.colors.rewies};
    }
  `,
};

export const Button = styled.button<{ $variant?: ButtonVariant; $square?: boolean }>`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.xs};
  height: 40px;
  min-width: ${({ $square }) => ($square ? '40px' : 'auto')};
  padding: 0 ${({ $square, theme }) => ($square ? '0' : theme.spacing.md)};
  border: 1px solid transparent;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-size: 14px;
  font-weight: ${({ theme }) => theme.fontWeight.medium};
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color ${({ theme }) => theme.transition.default},
    opacity ${({ theme }) => theme.transition.default};

  ${({ $variant = 'primary' }) => buttonVariants[$variant]}

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accentSoft};
    outline-offset: 2px;
  }
`;

export const ErrorText = styled.p`
  color: #b3261e;
  font-size: 14px;
`;

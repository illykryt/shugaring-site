import * as SwitchPrimitive from '@radix-ui/react-switch';
import React, { useState } from 'react';
import { styled } from 'styled-components';

import MoonIcon from '@/assets/icons/moon.svg';
import SunIcon from '@/assets/icons/sun.svg';
import { media, theme } from '@/styles/theme';

const SwitchRoot = styled(SwitchPrimitive.Root)`
  all: unset;
  width: 34px;
  height: 16px;
  background-color: ${({ theme }) => theme.colors.background};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  position: relative;
  cursor: pointer;
  transition: background-color ${({ theme }) => theme.transition.default};

  &[data-state='checked'] {
    background-color: ${({ theme }) => theme.colors.background};
  }

  &[data-disabled] {
    cursor: not-allowed;
    opacity: 0.5;
  }

  &:focus-visible {
    outline: 1px solid ${({ theme }) => theme.colors.primaryMain};
    outline-offset: 2px;
  }

  ${media.xl`
    width: 56px;
    height: 30px;
    background-color: ${theme.colors.accentSoft};
    border-radius: ${theme.borderRadius.lg};

    &[data-state='checked'] {
      background-color: ${theme.colors.headerText};
    }

    &:focus-visible {
      outline: 2px solid ${theme.colors.accentSoft};
    }
  `}
`;

const SwitchThumb = styled(SwitchPrimitive.Thumb)`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 12px;
  height: 12px;
  background-color: ${({ theme }) => theme.colors.accentSoft};
  color: ${({ theme }) => theme.colors.background};
  border-radius: 50%;
  transition: transform ${({ theme }) => theme.transition.default};
  transform: translateX(4px);
  will-change: transform;

  &[data-state='checked'] {
    transform: translateX(18px);
  }

  svg {
    width: 8px;
    height: 8px;
  }

  ${media.xl`
    width: 24px;
    height: 24px;
    background-color: ${theme.colors.background};
    color: ${theme.colors.accentSoft};
    transform: translateX(3px);

    &[data-state='checked'] {
      transform: translateX(29px);
      color: ${theme.colors.headerText};
    }

    svg {
      width: 13px;
      height: 13px;
    }
  `}
`;

const Container = styled.div`
  display: inline-flex;
  align-items: center;
`;

export const ThemeSwitcher = () => {
  const [checked, setChecked] = useState(false);

  const Icon = checked ? MoonIcon : SunIcon;

  const handleCheckedChange = (checked: boolean) => {
    setChecked(checked);
  };

  return (
    <Container>
      <SwitchRoot checked={checked} onCheckedChange={handleCheckedChange}>
        <SwitchThumb>
          <Icon />
        </SwitchThumb>
      </SwitchRoot>
    </Container>
  );
};

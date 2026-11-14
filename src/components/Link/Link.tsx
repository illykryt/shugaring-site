'use client';

import { default as NextLink } from 'next/link';
import React from 'react';
import { styled } from 'styled-components';

const StyledNextLink = styled(NextLink)`
  color: ${({ theme }) => theme.colors.textPrimary};
  text-decoration: none;
`;

type BaseLinkProps = {
  children: React.ReactNode;
  className?: string;
};

type AnchorLinkProps = BaseLinkProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | keyof BaseLinkProps> & {
    href?: string;
    type?: never;
  };

type ButtonLinkProps = BaseLinkProps & {
  href?: never;
  type?: 'button' | 'submit' | 'reset';
  onClick?: (e: React.MouseEvent) => void;
};

type LinkProps = AnchorLinkProps | ButtonLinkProps;

export const Link = ({ children, ...props }: LinkProps) => {
  const { href = '/', ...anchorProps } = props as AnchorLinkProps;
  return (
    <StyledNextLink href={href} {...anchorProps}>
      {children}
    </StyledNextLink>
  );
};

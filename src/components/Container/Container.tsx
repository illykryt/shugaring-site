import { styled } from 'styled-components';

import { media } from '@/styles/helpers/media';

const Wrapper = styled.div`
  display: flex;
  max-width: ${({ theme }) => theme.container.maxWidth};
  width: 100%;
  margin: 0 auto;
  padding-block: 80px;

  ${media.lg`
    padding-block: 64px;
  `}

  ${media.md`
    padding-block: 48px;
  `}
`;

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  id?: string;
}

export const Container = ({ children, className, id }: ContainerProps) => {
  return (
    <Wrapper className={className} id={id}>
      {children}
    </Wrapper>
  );
};

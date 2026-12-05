import { styled } from 'styled-components';

const Wrapper = styled.div`
  display: flex;
  max-width: ${({ theme }) => theme.container.maxWidth};
  width: 100%;
  margin: 0 auto;
  padding-block: 80px;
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

import { styled } from 'styled-components';

import { Container } from '@/components/Container';

const StyledContainer = styled(Container)`
  justify-content: center;
`;

const Title = styled.h2`
  font-family: ${({ theme }) => theme.fonts.tenorSans};
  font-size: ${({ theme }) => theme.fontSize.heading.h2};
  color: ${({ theme }) => theme.colors.headerText};
  font-weight: ${({ theme }) => theme.fontWeight.regular};
  max-width: 876px;
  text-align: center;
`;

export const TargetSection = () => {
  return (
    <StyledContainer>
      <Title>Моя мета — щоб ви виходили з впевненістю в собі і бажанням повернутися.</Title>
    </StyledContainer>
  );
};

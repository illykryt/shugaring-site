import { styled } from 'styled-components';

import { Container } from '@/components/Container';
import { media } from '@/styles/helpers/media';

const StyledContainer = styled(Container)`
  padding-block: 0;

  ${media.md`
    padding-inline: ${({ theme }) => theme.spacing.md};
  `}
`;

const Wrapper = styled.div`
  width: 100%;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.boxShadow.md};
`;

const Iframe = styled.iframe`
  display: block;
  width: 100%;
  height: clamp(360px, 34vw, 520px);
  border: 0;
`;

export const LocationSection = () => {
  return (
    <StyledContainer>
      <Wrapper>
        <Iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2540.576750575444!2d30.44673521573133!3d50.448983879475165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40d4cdf9cb998ed1%3A0xfead7fd131c2f074!2z0KjRg9Cz0LDRgNC40L3QsyDQuCDQstC-0YHQutC-0LLQsNGPINGN0L_QuNC70Y_RhtC40Y8!5e0!3m2!1sru!2sua!4v1637162156649!5m2!1sru!2sua"
          allowFullScreen
          loading="lazy"
        />
      </Wrapper>
    </StyledContainer>
  );
};

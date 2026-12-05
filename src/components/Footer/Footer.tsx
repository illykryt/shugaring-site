import NextLink from 'next/link';
import { styled } from 'styled-components';

import InstagramIcon from '@/assets/icons/instagram.svg';
import TelegramIcon from '@/assets/icons/telegram.svg';
import { media } from '@/styles/helpers/media';

const Container = styled.footer`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: ${({ theme }) => theme.colors.primaryMain};
  padding: ${({ theme }) => `${theme.spacing.xxl} ${theme.spacing.lg}`};
  gap: ${({ theme }) => theme.spacing.xl};

  ${media.md`
    padding: ${({ theme }) => `${theme.spacing.xl} ${theme.spacing.md}`};
    gap: ${({ theme }) => theme.spacing.lg};
  `}
`;

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.lg};
`;

const Title = styled.h3`
  font-family: ${({ theme }) => theme.fonts.noirPro};
  font-size: ${({ theme }) => theme.fontSize.text.md};
  color: ${({ theme }) => theme.colors.textPrimary};
  font-weight: ${({ theme }) => theme.fontWeight.medium};
  line-height: 1.3;
  text-transform: uppercase;
  text-align: center;
  max-width: 640px;

  ${media.md`
    font-size: ${({ theme }) => theme.fontSize.text.base};
    line-height: 1.4;
    letter-spacing: 0.02em;
  `}
`;

const SocialWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.lg};
`;

const StyledLink = styled(NextLink)`
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  text-decoration: none;
  color: ${({ theme }) => theme.colors.textPrimary};

  justify-content: center;
  transition: opacity ${({ theme }) => theme.transition.default};

  &:hover {
    opacity: 0.8;
  }

  svg {
    width: 100%;
    height: 100%;
  }

  ${media.md`
    width: 44px;
    height: 44px;
  `}
`;

/* Instagram glyph has more internal padding in its viewBox than Telegram's —
   scale it up so both icons look the same size. */
const InstagramLink = styled(StyledLink)`
  svg {
    transform: scale(1.15);
  }
`;

const PhoneNumber = styled(NextLink)`
  line-height: 1.4;
  font-family: ${({ theme }) => theme.fonts.noirPro};
  font-size: ${({ theme }) => theme.fontSize.text.base};
  color: ${({ theme }) => theme.colors.textPrimary};
  font-weight: ${({ theme }) => theme.fontWeight.light};
  text-align: center;
  text-decoration: none;
`;

const AddressLink = styled(PhoneNumber)`
  text-decoration: underline;
`;

export const Footer = () => {
  return (
    <Container id="contacts">
      <Wrapper>
        <Title>
          Зв&apos;яжіться зі мною зручним способом — відповім на всі питання та підберу час для
          візиту.
        </Title>

        <SocialWrapper>
          <InstagramLink href="https://www.instagram.com/shugaring_studio/" aria-label="Instagram">
            <InstagramIcon />
          </InstagramLink>

          <StyledLink href="https://t.me/shugaring_studio" aria-label="Telegram">
            <TelegramIcon />
          </StyledLink>
        </SocialWrapper>
      </Wrapper>

      <Wrapper>
        <PhoneNumber href="tel:+380973909127">+38 097 390 9127</PhoneNumber>

        <AddressLink
          href="https://maps.app.goo.gl/m3Ytr1xWmEmSx1xJA"
          target="_blank"
          rel="noopener noreferrer"
        >
          Київ, вул. Михайла Брайчевського, 9
        </AddressLink>
      </Wrapper>
    </Container>
  );
};

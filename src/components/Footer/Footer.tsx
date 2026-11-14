import NextLink from 'next/link';
import { styled } from 'styled-components';

import InstagramIcon from '@/assets/icons/instagram.svg';
import TelegramIcon from '@/assets/icons/telegram.svg';

const Container = styled.footer`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: ${({ theme }) => theme.colors.primaryMain};
  padding: ${({ theme }) => `${theme.spacing.xxl} ${theme.spacing.lg}`};
  gap: ${({ theme }) => theme.spacing.xl};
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
  line-height: 1;
  text-transform: uppercase;
  text-align: center;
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

  svg {
    width: 100%;
    height: 100%;
  }
`;

const PhoneNumber = styled(NextLink)`
  font-family: ${({ theme }) => theme.fonts.noirPro};
  font-size: ${({ theme }) => theme.fontSize.text.base};
  color: ${({ theme }) => theme.colors.textPrimary};
  font-weight: ${({ theme }) => theme.fontWeight.light};
  line-height: 1;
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
          <StyledLink href="https://www.instagram.com/shugaring_studio/">
            <InstagramIcon />
          </StyledLink>

          <StyledLink href="https://t.me/shugaring_studio">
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

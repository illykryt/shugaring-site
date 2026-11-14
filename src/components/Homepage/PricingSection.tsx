'use client';

import { styled } from 'styled-components';

import PriceCoverImage from '@/assets/images/priceCover.jpg';
import { media } from '@/styles/helpers/media';
import type { PriceGroup, Service } from '@/types/pricing';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
  width: 100%;
`;

const Section = styled.section`
  background-image: url(${PriceCoverImage.src});
  width: 100%;

  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xxl};
  background-attachment: fixed;
  background-position: center center;
  background-size: cover;

  ${media.md`
    padding: 80px 16px;
  `}
`;

const Title = styled.h2`
  font-family: ${({ theme }) => theme.fonts.tenorSans};
  font-size: ${({ theme }) => theme.fontSize.heading.h2};
  font-weight: ${({ theme }) => theme.fontWeight.regular};
  color: ${({ theme }) => theme.colors.headerText};
  text-align: center;
`;

const Groups = styled.div`
  width: 100%;
  max-width: 820px;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xxl};
`;

const Card = styled.div`
  position: relative;
  width: 100%;
  background-color: rgba(255, 254, 253, 0.65);
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  box-shadow: ${({ theme }) => theme.boxShadow.lg};
  padding: ${({ theme }) => `48px ${theme.spacing.xl} ${theme.spacing.sm}`};

  ${media.md`
    padding: 40px 16px 8px;
  `}
`;

const GroupHeader = styled.h3`
  position: absolute;
  top: 0;
  left: 50%;
  transform: translate(-50%, -50%);
  margin: 0;
  padding: ${({ theme }) => `${theme.spacing.base} ${theme.spacing.xl}`};
  background-color: ${({ theme }) => theme.colors.accentSoft};
  color: ${({ theme }) => theme.colors.background};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-family: ${({ theme }) => theme.fonts.noirPro};
  font-size: ${({ theme }) => theme.fontSize.text.md};
  font-weight: ${({ theme }) => theme.fontWeight.medium};
  text-transform: uppercase;
  white-space: nowrap;
  text-align: center;

  ${media.md`
    font-size: 14px;
    white-space: normal;
    width: max-content;
    max-width: 90%;
  `}
`;

const Row = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => `${theme.spacing.base} ${theme.spacing.xs}`};
  border-bottom: 1px solid ${({ theme }) => theme.colors.accentSoft};

  &:last-child {
    border-bottom: none;
  }
`;

const Name = styled.span`
  font-family: ${({ theme }) => theme.fonts.noirPro};
  font-size: ${({ theme }) => theme.fontSize.text.base};
  color: ${({ theme }) => theme.colors.textPrimary};

  ${media.md`
    font-size: 14px;
  `}
`;

const Price = styled.span`
  font-family: ${({ theme }) => theme.fonts.noirPro};
  font-size: ${({ theme }) => theme.fontSize.text.base};
  color: ${({ theme }) => theme.colors.textPrimary};
  white-space: nowrap;

  ${media.md`
    font-size: 14px;
  `}
`;

const formatName = (service: Service) =>
  service.description ? `${service.name} (${service.description})` : service.name;

const formatPrice = (service: Service) =>
  service.priceSecondary ? `₴ ${service.price}/${service.priceSecondary}` : `₴ ${service.price}`;

interface PricingSectionProps {
  priceGroups: PriceGroup[];
}

export const PricingSection = ({ priceGroups }: PricingSectionProps) => {
  return (
    <Container id="prices">
      <Title>Ціни та послуги</Title>

      <Section>
        {priceGroups.length > 0 && (
          <Groups>
            {priceGroups.map(({ category, services }) => (
              <Card key={category.id}>
                <GroupHeader>{category.title}</GroupHeader>
                {services.map((service) => (
                  <Row key={service.id}>
                    <Name>{formatName(service)}</Name>
                    <Price>{formatPrice(service)}</Price>
                  </Row>
                ))}
              </Card>
            ))}
          </Groups>
        )}
      </Section>
    </Container>
  );
};

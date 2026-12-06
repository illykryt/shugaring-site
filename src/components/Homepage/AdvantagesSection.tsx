import { styled } from 'styled-components';

// Placeholder photos — swap for real advantage shots (sugaring process, paste, sterility).
import Slide1 from '@/assets/images/slide1.jpg';
import Slide2 from '@/assets/images/slide2.jpg';
import Slide3 from '@/assets/images/slide3.jpg';
import Slide4 from '@/assets/images/slide4.jpg';
import Slide5 from '@/assets/images/slide5.jpg';
import Slide6 from '@/assets/images/slide6.jpg';
import { Container } from '@/components/Container';
import { Slider, type SliderSlide } from '@/components/Slider';
import { media } from '@/styles/helpers/media';

const advantages: SliderSlide[] = [
  {
    id: 'experience',
    image: Slide1,
    title: 'Досвід',
    description: '7+ років роботи, сотні задоволених клієнток',
  },
  {
    id: 'materials',
    image: Slide2,
    title: 'Якість матеріалів',
    description: 'Всі метеріали преміум-класу',
  },
  {
    id: 'sterility',
    image: Slide3,
    title: 'Стерильність',
    description: 'Одноразові матеріали, дезінфекція після кожного',
  },
  {
    id: 'painless',
    image: Slide4,
    title: 'Безболісність',
    description: 'Правильна техніка = мінімум дискомфорту',
  },
  {
    id: 'individual',
    image: Slide5,
    title: 'Індивідуальний підхід',
    description: 'Робота з урахуванням особливостей вашої шкіри',
  },
  {
    id: 'privacy',
    image: Slide6,
    title: 'Конфіденційність',
    description: 'Ваша приватність гарантована',
  },
];

const StyledContainer = styled(Container)`
  justify-content: center;
  padding-inline: ${({ theme }) => theme.spacing.xl};

  ${media.md`
    padding-inline: ${({ theme }) => theme.spacing.md};
  `}
`;

const SliderWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xl};
  width: 100%;
  max-width: ${({ theme }) => theme.container.maxWidthMd};
`;

const Title = styled.h2`
  font-family: ${({ theme }) => theme.fonts.tenorSans};
  font-size: ${({ theme }) => theme.fontSize.heading.h2};
  color: ${({ theme }) => theme.colors.headerText};
  font-weight: ${({ theme }) => theme.fontWeight.regular};
  text-align: center;
`;

export const AdvantagesSection = () => {
  return (
    <StyledContainer>
      <SliderWrapper>
        <Title>Чому обирають мою студію?</Title>
        <Slider slides={advantages} />
      </SliderWrapper>
    </StyledContainer>
  );
};

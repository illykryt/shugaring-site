'use client';

import { AnimatePresence } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { styled } from 'styled-components';
import { useIsomorphicLayoutEffect } from 'usehooks-ts';

import { Container } from '@/components/Container';
import { media } from '@/styles/theme';
import type { Review } from '@/types/review';

import { TestimonialsItem } from './TestimonialsItem';

const StyledContainer = styled(Container)`
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xl};
  padding-inline: ${({ theme }) => theme.spacing.xl};

  ${media.md`
    gap: ${({ theme }) => theme.spacing.lg};
    padding-inline: ${({ theme }) => theme.spacing.md};
  `}
`;

const Title = styled.h2`
  font-family: ${({ theme }) => theme.fonts.tenorSans};
  font-size: ${({ theme }) => theme.fontSize.heading.h2};
  font-weight: ${({ theme }) => theme.fontWeight.regular};
  color: ${({ theme }) => theme.colors.headerText};
  text-align: center;

  ${media.md`
    font-size: ${({ theme }) => theme.fontSize.heading.h4};
  `}

  ${media.sm`
    font-size: ${({ theme }) => theme.fontSize.heading.h5};
  `}
`;

const List = styled.div`
  position: relative;
  width: 100%;
  max-width: 900px;
  height: 360px;
  margin: 0 auto;

  ${media.md`
    height: 560px;
  `}

  ${media.sm`
    height: 600px;
  `}

  ${media.xs`
    height: 640px;
  `}
`;

const ROTATE_INTERVAL_MS = 5000;

const MOCK_REVIEWS: Review[] = [
  {
    id: 1,
    authorName: 'Марина Ніколенко',
    authorPhotoUrl: null,
    authorUrl: null,
    rating: 5,
    text: 'Дуже гарне місце, і дуже гарна і приємна майстриня, яка фахівець у цій справі. Привітне спілкування і атмосфера для комфорту без сором’язливості ❤️',
    relativeTime: '2 weeks ago',
    publishedAt: '2025-06-12',
  },
  {
    id: 2,
    authorName: 'Александра Харченко',
    authorPhotoUrl: null,
    authorUrl: null,
    rating: 5,
    text: 'Сделала эпиляцию у мастера Екатерина и очень довольна. Процедура выполнена быстро и почти безболезненно. Результат превосходный! Гладкость кожи идеальная, не осталось ни одного лишнего волоска. За непринуждённой беседой не заметила, как пролетело время. Очень приятный человек и отличный специалист.',
    relativeTime: '5 months ago',
    publishedAt: '2025-01-17',
  },
  {
    id: 3,
    authorName: 'Ольга Петренко',
    authorPhotoUrl: null,
    authorUrl: null,
    rating: 5,
    text: 'Найкращий шугаринг у місті! Майстер уважна до деталей, усе стерильно й акуратно. Записуюся вже втретє і завжди задоволена результатом.',
    relativeTime: '1 month ago',
    publishedAt: '2025-05-03',
  },
  {
    id: 4,
    authorName: 'Юлія Ковальчук',
    authorPhotoUrl: null,
    authorUrl: null,
    rating: 4,
    text: 'Приємна атмосфера, охайно та професійно. Трохи довелося почекати, але результат того вартий. Рекомендую!',
    relativeTime: '3 weeks ago',
    publishedAt: '2025-06-01',
  },
  {
    id: 5,
    authorName: 'Дарина Мельник',
    authorPhotoUrl: null,
    authorUrl: null,
    rating: 5,
    text: 'Ходжу сюди постійно. Шкіра гладенька надовго, подразнень немає взагалі. Дуже дякую за турботу і професіоналізм!',
    relativeTime: '2 months ago',
    publishedAt: '2025-04-22',
  },
];

const VARIANT = {
  small: { scale: 0.85, opacity: 0.85 },
  large: { scale: 1, opacity: 1 },
} as const;

const GAP_PX = 24;

type TestimonialsSectionProps = {
  reviews?: Review[];
};

export const TestimonialsSection = ({ reviews = MOCK_REVIEWS }: TestimonialsSectionProps) => {
  const [start, setStart] = useState(0);
  const topRef = useRef<HTMLDivElement>(null);
  const [topHeight, setTopHeight] = useState(0);

  useEffect(() => {
    if (reviews.length <= 2) return;

    const id = setInterval(() => {
      setStart((current) => (current + 1) % reviews.length);
    }, ROTATE_INTERVAL_MS);

    return () => clearInterval(id);
  }, [reviews.length]);

  const top = reviews.length ? reviews[start % reviews.length] : null;

  useIsomorphicLayoutEffect(() => {
    const measure = () => {
      if (topRef.current) setTopHeight(topRef.current.offsetHeight);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [top?.id]);

  if (!top) return null;

  const bottom = reviews[(start + 1) % reviews.length];
  const showBottom = reviews.length > 1 && bottom.id !== top.id;
  const largeTop = topHeight * VARIANT.small.scale + GAP_PX;

  return (
    <StyledContainer id="reviews">
      <Title>Відгуки</Title>

      <List>
        <AnimatePresence initial={false}>
          <TestimonialsItem key={top.id} review={top} variant="small" innerRef={topRef} />
          {showBottom && (
            <TestimonialsItem
              key={bottom.id}
              review={bottom}
              variant="large"
              offsetTop={largeTop}
            />
          )}
        </AnimatePresence>
      </List>
    </StyledContainer>
  );
};

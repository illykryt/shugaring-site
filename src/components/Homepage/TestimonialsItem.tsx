import { motion } from 'motion/react';
import { css, styled } from 'styled-components';

import { media } from '@/styles/theme';
import { Review } from '@/types/review';

export const Card = styled(motion.div)<{ $variant: 'small' | 'large' }>`
  position: absolute;
  left: 0;
  right: 0;
  margin-inline: auto;
  max-width: 860px;
  display: flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing.xl};
  padding: ${({ theme }) => `${theme.spacing.lg} ${theme.spacing.xl}`};
  background-color: ${({ theme }) => theme.colors.rewies};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  will-change: transform, opacity;

  transform-origin: top center;
  ${({ $variant }) =>
    $variant === 'small' &&
    css`
      top: 0;
    `}

  ${media.md`
    flex-direction: column;
    gap: ${({ theme }) => theme.spacing.sm};
    padding: ${({ theme }) => `${theme.spacing.md} ${theme.spacing.lg}`} ;
  `}
`;

const Author = styled.div`
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
  min-width: 180px;
`;

const AuthorName = styled.span`
  font-family: ${({ theme }) => theme.fonts.tenorSans};
  font-weight: ${({ theme }) => theme.fontWeight.regular};
  color: ${({ theme }) => theme.colors.textPrimary};
  font-size: ${({ theme }) => theme.fontSize.text.big};
`;

const Meta = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
`;

const DateLabel = styled.span`
  font-family: ${({ theme }) => theme.fonts.noirPro};
  font-size: ${({ theme }) => theme.fontSize.text.sm};
  color: ${({ theme }) => theme.colors.headerText};
`;

const StarsRow = styled.span`
  display: inline-flex;
  gap: 2px;
  color: ${({ theme }) => theme.colors.accentSoft};
  font-size: ${({ theme }) => theme.fontSize.text.sm};
  line-height: 1;
`;

const Text = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.noirPro};
  font-weight: ${({ theme }) => theme.fontWeight.light};
  color: ${({ theme }) => theme.colors.textPrimary};
  font-size: ${({ theme }) => theme.fontSize.text.base};
  line-height: 1.5;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  overflow: hidden;
`;

const VARIANT = {
  small: { scale: 0.85, opacity: 0.85 },
  large: { scale: 1, opacity: 1 },
} as const;

const TRANSITION = { duration: 0.7, ease: [0.22, 1, 0.36, 1] } as const;

const formatDate = (iso: string | null) => {
  if (!iso) return '';
  const [year, month, day] = iso.slice(0, 10).split('-');
  if (!year || !month || !day) return '';
  return `${day}.${month}.${year}`;
};

const Stars = ({ rating }: { rating: number }) => (
  <StarsRow aria-label={`${rating} з 5`}>
    {Array.from({ length: 5 }, (_, i) => (
      <span key={i} aria-hidden="true">
        {i < rating ? '★' : '☆'}
      </span>
    ))}
  </StarsRow>
);

interface TestimonialsItemProps {
  review: Review;
  variant: 'small' | 'large';
  innerRef?: React.Ref<HTMLDivElement>;
  offsetTop?: number;
}

export const TestimonialsItem = ({
  review,
  variant,
  innerRef,
  offsetTop,
}: TestimonialsItemProps) => {
  return (
    <Card
      ref={innerRef}
      layout
      $variant={variant}
      style={variant === 'large' ? { top: offsetTop } : undefined}
      initial={{ opacity: 0, y: 56, scale: VARIANT[variant].scale }}
      animate={{ opacity: VARIANT[variant].opacity, y: 0, scale: VARIANT[variant].scale }}
      exit={{ opacity: 0, y: -56 }}
      transition={TRANSITION}
    >
      <Author>
        <AuthorName>{review.authorName}</AuthorName>
        <Meta>
          <DateLabel>{formatDate(review.publishedAt)}</DateLabel>
          <Stars rating={review.rating} />
        </Meta>
      </Author>
      <Text>{review.text}</Text>
    </Card>
  );
};

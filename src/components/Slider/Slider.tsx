'use client';

import { motion } from 'motion/react';
import NextImage, { type StaticImageData } from 'next/image';
import React, { useState } from 'react';
import { css, styled } from 'styled-components';
import { useMediaQuery } from 'usehooks-ts';

import { Dialog } from '@/components/Dialog';
import { media } from '@/styles/helpers/media';
import { theme } from '@/styles/theme';

type Variants = 'circle' | 'square';

const variants = {
  circle: css`
    border-radius: ${({ theme }) => theme.borderRadius.half};
  `,
  square: css`
    border-radius: ${({ theme }) => theme.borderRadius.md};
  `,
};

const ChevronIcon = ({ direction }: { direction: 'left' | 'right' }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d={direction === 'left' ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6'}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Root = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
  width: 100%;

  ${media.md`
    gap: ${theme.spacing.sm};
  `}
`;

const Viewport = styled.div`
  flex: 1;
  overflow: hidden;
`;

const Track = styled(motion.div)<{ $itemsPerView: number }>`
  display: flex;
  width: 100%;
  will-change: transform;
`;

const Slide = styled.div<{ $itemsPerView: number }>`
  flex: 0 0 ${({ $itemsPerView }) => 100 / $itemsPerView}%;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: ${({ theme }) => theme.spacing.lg};
  padding: 0 ${({ theme }) => theme.spacing.xl};

  ${media.lg`
    padding: 0 ${theme.spacing.md};
  `}
`;

const ImageWrapper = styled.div<{ $variant: Variants }>`
  position: relative;
  width: 100%;
  max-width: 340px;
  aspect-ratio: 1 / 1;
  overflow: hidden;
  ${({ $variant }) => variants[$variant]}
`;

const StyledNextImage = styled(NextImage)`
  object-fit: cover;
`;

const SlideTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.noirPro};
  font-size: ${({ theme }) => theme.fontSize.text.md};
  color: ${({ theme }) => theme.colors.textPrimary};
  font-weight: ${({ theme }) => theme.fontWeight.bold};
  margin: 0;
`;

const SlideDescription = styled.p`
  font-family: ${({ theme }) => theme.fonts.noirPro};
  font-size: ${({ theme }) => theme.fontSize.text.base};
  color: ${({ theme }) => theme.colors.textPrimary};
  font-weight: ${({ theme }) => theme.fontWeight.light};
  max-width: 260px;
  margin: 0;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  overflow: hidden;
`;

const ArrowButton = styled.button`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.half};
  background-color: ${({ theme }) => theme.colors.accentSoft};
  color: ${({ theme }) => theme.colors.background};
  cursor: pointer;
  transition: background-color ${({ theme }) => theme.transition.default};

  &:hover:not(:disabled) {
    background-color: ${({ theme }) => theme.colors.hover.accentSoft};
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accentSoft};
    outline-offset: 2px;
  }

  ${media.md`
    width: 40px;
    height: 40px;
  `}
`;

const ReadMoreButton = styled.button`
  font-family: ${({ theme }) => theme.fonts.noirPro};
  font-size: ${({ theme }) => theme.fontSize.text.base};
  font-weight: ${({ theme }) => theme.fontWeight.medium};
  color: ${({ theme }) => theme.colors.background};
  padding: ${({ theme }) => theme.spacing.base} ${({ theme }) => theme.spacing.xl};
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background-color: ${({ theme }) => theme.colors.textPrimary};
  cursor: pointer;
  transition: background-color ${({ theme }) => theme.transition.default};

  &:hover {
    background-color: ${({ theme }) => theme.colors.hover.textPrimary};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accentSoft};
    outline-offset: 2px;
  }
`;

export type SliderSlide = {
  id: string;
  image: string | StaticImageData;
  title: string;
  description: string;
  /** Full article shown in a dialog via the "Читати більше" button. */
  content?: React.ReactNode;
};

type SliderProps = {
  slides: SliderSlide[];
  variant?: Variants;
};

const getItemsPerView = (isTablet: boolean, isMobile: boolean) => {
  if (isMobile) return 1;
  if (isTablet) return 2;

  return 3;
};

export const Slider = ({ slides, variant = 'circle' }: SliderProps) => {
  const isTablet = useMediaQuery(`(max-width: ${theme.breakpoints.lg})`);
  const isMobile = useMediaQuery(`(max-width: ${theme.breakpoints.md})`);

  const itemsPerView = getItemsPerView(isTablet, isMobile);
  const maxIndex = Math.max(0, slides.length - itemsPerView);

  const [index, setIndex] = useState(0);
  const [openSlide, setOpenSlide] = useState<SliderSlide | null>(null);

  // Clamp during render so the index stays valid when itemsPerView (and thus
  // maxIndex) shrinks on smaller viewports — no effect/cascading render needed.
  const activeIndex = Math.min(index, maxIndex);

  const handlePrev = () => setIndex(Math.max(0, activeIndex - 1));
  const handleNext = () => setIndex(Math.min(maxIndex, activeIndex + 1));

  // The track is 100% of the viewport wide, so a translateX percentage resolves
  // against the viewport: one slide is (100 / itemsPerView)% per step.
  const offset = activeIndex * (100 / itemsPerView);

  return (
    <Root>
      <ArrowButton
        type="button"
        aria-label="Попередній слайд"
        onClick={handlePrev}
        disabled={activeIndex === 0}
      >
        <ChevronIcon direction="left" />
      </ArrowButton>

      <Viewport>
        <Track
          $itemsPerView={itemsPerView}
          animate={{ x: `-${offset}%` }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
        >
          {slides.map((slide) => (
            <Slide key={slide.id} $itemsPerView={itemsPerView}>
              <ImageWrapper $variant={variant}>
                <StyledNextImage
                  src={slide.image}
                  alt={slide.title}
                  fill
                  sizes="(max-width: 767px) 80vw, (max-width: 1023px) 40vw, 30vw"
                />
              </ImageWrapper>

              <SlideTitle>{slide.title}</SlideTitle>
              <SlideDescription>{slide.description}</SlideDescription>

              {slide.content && (
                <ReadMoreButton type="button" onClick={() => setOpenSlide(slide)}>
                  Читати більше
                </ReadMoreButton>
              )}
            </Slide>
          ))}
        </Track>
      </Viewport>

      <ArrowButton
        type="button"
        aria-label="Наступний слайд"
        onClick={handleNext}
        disabled={activeIndex >= maxIndex}
      >
        <ChevronIcon direction="right" />
      </ArrowButton>

      <Dialog open={openSlide !== null} onClose={() => setOpenSlide(null)} title={openSlide?.title}>
        {openSlide?.content}
      </Dialog>
    </Root>
  );
};

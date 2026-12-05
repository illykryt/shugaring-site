import type { PricingItem } from '@/types/pricing';

/** Replace with real salon prices; ids should stay stable if clients cache them */
export const pricingItems: PricingItem[] = [
  { id: 1, title: 'Ніжки повністю/до або вище колін (+пальчики)', price: '650/500', type: 'main' },
  { id: 2, title: 'Руки повністю/ до або вище ліктя (+пальчики)', price: '500/400', type: 'main' },
  { id: 3, title: 'Бікіні класичне (по лінії трусиків)', price: '400', type: 'main' },
  { id: 4, title: 'Лобок', price: '300', type: 'main' },
  { id: 5, title: 'Сіднички', price: '300', type: 'main' },
  { id: 6, title: 'Міжсіднічка', price: '250', type: 'main' },
  { id: 7, title: 'Пахви', price: '300', type: 'main' },
  { id: 8, title: 'Живіт', price: '450', type: 'main' },
  { id: 9, title: 'Обличчя повністю', price: '150', type: 'main' },
  { id: 10, title: 'Верхня губа', price: '150', type: 'main' },
  { id: 11, title: 'Окрема зона на обличчі', price: '150', type: 'main' },
  { id: 12, title: 'Смужка на животі', price: '150', type: 'main' },
  { id: 13, title: 'Поясничка', price: '350', type: 'main' },
  { id: 14, title: 'Пальчики', price: '150', type: 'main' },
  { id: 15, title: 'Ензимний / кислотний пілінг', price: '150', type: 'additional' },
  { id: 16, title: 'SOS маска відбілююча, протизапальна', price: '150', type: 'additional' },
  { id: 17, title: 'Механічна чистка від врослого', price: '150', type: 'additional' },
  { id: 18, title: 'Лікування врослого волосся', price: '450', type: 'additional' },
  { id: 19, title: 'Обличчя', price: '200', type: 'alginate' },
  { id: 20, title: 'Обличчя+шия', price: '350', type: 'alginate' },
  { id: 21, title: 'Декольте', price: '300', type: 'alginate' },
  { id: 22, title: 'Лобок', price: '250', type: 'alginate' },
];

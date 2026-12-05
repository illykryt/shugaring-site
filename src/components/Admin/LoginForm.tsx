'use client';

import { useActionState } from 'react';
import { styled } from 'styled-components';

import { login, type LoginState } from '@/app/admin/actions';

import { Button, Card, ErrorText, Input, Page } from './ui';

const Center = styled(Page)`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.spacing.md};
`;

const Form = styled(Card).attrs({ as: 'form' })`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
  width: 100%;
  max-width: 380px;
  padding: ${({ theme }) => theme.spacing.xl};
`;

const Title = styled.h1`
  font-family: ${({ theme }) => theme.fonts.tenorSans};
  font-weight: ${({ theme }) => theme.fontWeight.regular};
  font-size: 28px;
  color: ${({ theme }) => theme.colors.headerText};
  text-align: center;
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

const Label = styled.label`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
  font-size: 14px;
`;

const initialState: LoginState = { error: null };

export const LoginForm = () => {
  const [state, formAction, pending] = useActionState(login, initialState);

  return (
    <Center>
      <Form action={formAction}>
        <Title>Адмін-панель</Title>

        <Label>
          Email
          <Input name="email" type="email" autoComplete="username" required autoFocus />
        </Label>

        <Label>
          Пароль
          <Input name="password" type="password" autoComplete="current-password" required />
        </Label>

        {state.error && <ErrorText role="alert">{state.error}</ErrorText>}

        <Button type="submit" disabled={pending}>
          {pending ? 'Вхід…' : 'Увійти'}
        </Button>
      </Form>
    </Center>
  );
};

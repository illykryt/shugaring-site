'use client';

import NextLink from 'next/link';
import { createContext, useContext, useState, useTransition, type FormEvent } from 'react';
import { css, styled } from 'styled-components';

import type { CategoryRow, ServiceRow } from '@/api/supabase';
import {
  createCategory,
  createService,
  deleteCategory,
  deleteService,
  logout,
  moveCategory,
  moveService,
  setCategoryActive,
  setServiceActive,
  updateCategory,
  updateService,
  type ActionResult,
} from '@/app/admin/actions';

import { Button, Card, ErrorText, Input, Page } from './ui';

/* ------------------------------------------------------------------ state */

type Runner = {
  pending: boolean;
  run: (action: () => Promise<ActionResult>, onSuccess?: () => void) => void;
};

const RunnerContext = createContext<Runner | null>(null);

const useRunner = () => {
  const ctx = useContext(RunnerContext);
  if (!ctx) throw new Error('useRunner must be used inside AdminDashboard');
  return ctx;
};

/* ----------------------------------------------------------------- styles */

const Layout = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
  max-width: 1100px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing.lg} ${({ theme }) => theme.spacing.md} 80px;
`;

const TopBar = styled.header`
  position: sticky;
  top: 0;
  z-index: ${({ theme }) => theme.zIndex.sticky};
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.base};
  padding: ${({ theme }) => theme.spacing.base} ${({ theme }) => theme.spacing.md};
  background-color: ${({ theme }) => theme.colors.accentSoft};
  color: ${({ theme }) => theme.colors.background};
`;

const BrandTitle = styled.h1`
  font-family: ${({ theme }) => theme.fonts.tenorSans};
  font-weight: ${({ theme }) => theme.fontWeight.regular};
  font-size: 20px;
`;

const TopBarActions = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.base};
  font-size: 14px;
`;

const TopLink = styled(NextLink)`
  color: inherit;
`;

const Email = styled.span`
  opacity: 0.85;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    display: none;
  }
`;

const Toast = styled.div`
  position: fixed;
  left: 50%;
  bottom: ${({ theme }) => theme.spacing.lg};
  transform: translateX(-50%);
  z-index: ${({ theme }) => theme.zIndex.toast};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
  max-width: calc(100% - 32px);
  padding: ${({ theme }) => theme.spacing.base} ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background-color: #b3261e;
  color: #fff;
  box-shadow: ${({ theme }) => theme.boxShadow.lg};
  font-size: 14px;

  button {
    all: unset;
    cursor: pointer;
    font-size: 18px;
    line-height: 1;
  }
`;

const InlineForm = styled.form`
  display: flex;
  gap: ${({ theme }) => theme.spacing.sm};
`;

const SectionTitle = styled.h2`
  font-size: 16px;
  font-weight: ${({ theme }) => theme.fontWeight.semiBold};
  margin-bottom: ${({ theme }) => theme.spacing.base};
`;

const hiddenStyle = css`
  opacity: 0.55;
`;

const CategoryHeader = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  padding-bottom: ${({ theme }) => theme.spacing.md};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  border-bottom: 1px solid ${({ theme }) => theme.colors.primaryMain};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    flex-wrap: wrap;
  }
`;

const CategoryTitleForm = styled.form<{ $hidden: boolean }>`
  display: flex;
  flex: 1;
  min-width: 200px;
  gap: ${({ theme }) => theme.spacing.sm};

  input {
    font-size: 17px;
    font-weight: ${({ theme }) => theme.fontWeight.semiBold};
    text-transform: uppercase;
  }

  ${({ $hidden }) => $hidden && hiddenStyle}
`;

const Group = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: ${({ theme }) => theme.spacing.xs};

  &[data-area='order'] {
    justify-content: flex-start;
  }
`;

const Badge = styled.span`
  padding: 2px 8px;
  border-radius: 999px;
  background-color: ${({ theme }) => theme.colors.primaryMain};
  font-size: 12px;
  white-space: nowrap;
`;

const ColumnLabels = styled.div`
  display: grid;
  grid-template-columns: 84px minmax(0, 2fr) minmax(0, 1.4fr) 88px 88px 252px;
  gap: ${({ theme }) => theme.spacing.sm};
  padding: 0 ${({ theme }) => theme.spacing.xs};
  font-size: 12px;
  color: ${({ theme }) => theme.colors.headerText};

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    display: none;
  }
`;

const rowGrid = css`
  display: grid;
  grid-template-columns: 84px minmax(0, 2fr) minmax(0, 1.4fr) 88px 88px 252px;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.xs};

  /* Tablet/mobile: name and note full width, two prices side by side,
     then the order arrows and actions on one line. */
  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    display: flex;
    flex-wrap: wrap;
    padding: ${({ theme }) => theme.spacing.base} 0;

    [data-area='name'],
    [data-area='desc'] {
      flex: 1 1 100%;
    }
    [data-area='price'],
    [data-area='price2'] {
      flex: 1 1 calc(50% - 4px);
    }
    [data-area='order'] {
      flex: none;
    }
    [data-area='actions'] {
      flex: 1 1 auto;
    }
    [data-area='name'] {
      order: 1;
    }
    [data-area='desc'] {
      order: 2;
    }
    [data-area='price'] {
      order: 3;
    }
    [data-area='price2'] {
      order: 4;
    }
    [data-area='order'] {
      order: 5;
    }
    [data-area='actions'] {
      order: 6;
    }
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    button {
      height: 36px;
      padding-inline: ${({ theme }) => theme.spacing.base};
    }
    [data-area='order'] button,
    [data-area='actions'] button:last-child {
      width: 36px;
      min-width: 36px;
      padding: 0;
    }
  }
`;

const ServiceForm = styled.form<{ $hidden?: boolean }>`
  ${rowGrid}
  border-bottom: 1px solid ${({ theme }) => theme.colors.rewies};

  ${({ $hidden }) =>
    $hidden &&
    css`
      input {
        ${hiddenStyle}
      }
    `}
`;

const NewServiceForm = styled.form`
  ${rowGrid}
  margin-top: ${({ theme }) => theme.spacing.sm};
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.xs};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background-color: ${({ theme }) => theme.colors.rewies};

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    padding: ${({ theme }) => theme.spacing.base};
  }
`;

const NewServiceLabel = styled.span`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.headerText};
`;

const Empty = styled.p`
  padding: ${({ theme }) => theme.spacing.md} 0;
  color: ${({ theme }) => theme.colors.headerText};
  font-size: 14px;
`;

const Hint = styled.p`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.headerText};
`;

/* ------------------------------------------------------------- components */

const MoveButtons = ({
  isFirst,
  isLast,
  onMove,
  label,
}: {
  isFirst: boolean;
  isLast: boolean;
  onMove: (direction: 'up' | 'down') => void;
  label: string;
}) => {
  const { pending } = useRunner();
  return (
    <Group data-area="order">
      <Button
        type="button"
        $variant="ghost"
        $square
        disabled={pending || isFirst}
        onClick={() => onMove('up')}
        aria-label={`${label}: вище`}
        title="Вище"
      >
        ↑
      </Button>
      <Button
        type="button"
        $variant="ghost"
        $square
        disabled={pending || isLast}
        onClick={() => onMove('down')}
        aria-label={`${label}: нижче`}
        title="Нижче"
      >
        ↓
      </Button>
    </Group>
  );
};

const VisibilityButton = ({ isActive, onToggle }: { isActive: boolean; onToggle: () => void }) => {
  const { pending } = useRunner();
  return (
    <Button
      type="button"
      $variant={isActive ? 'ghost' : 'secondary'}
      disabled={pending}
      onClick={onToggle}
      title={isActive ? 'Сховати з сайту' : 'Показати на сайті'}
    >
      {isActive ? 'Сховати' : 'Показати'}
    </Button>
  );
};

const ServiceItem = ({
  service,
  isFirst,
  isLast,
}: {
  service: ServiceRow;
  isFirst: boolean;
  isLast: boolean;
}) => {
  const { pending, run } = useRunner();
  const [dirty, setDirty] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    run(() => updateService(service.id, formData));
  };

  const handleDelete = () => {
    if (!window.confirm(`Видалити «${service.name}»? Цю дію не можна скасувати.`)) return;
    run(() => deleteService(service.id));
  };

  return (
    <ServiceForm
      $hidden={!service.is_active}
      onSubmit={handleSubmit}
      onChange={() => setDirty(true)}
    >
      <MoveButtons
        isFirst={isFirst}
        isLast={isLast}
        label={service.name}
        onMove={(direction) => run(() => moveService(service.id, direction))}
      />
      <Input
        data-area="name"
        name="name"
        defaultValue={service.name}
        placeholder="Назва"
        aria-label="Назва"
        required
      />
      <Input
        data-area="desc"
        name="description"
        defaultValue={service.description ?? ''}
        placeholder="Уточнення"
        aria-label="Уточнення"
      />
      <Input
        data-area="price"
        name="price"
        type="number"
        min={0}
        step={1}
        inputMode="numeric"
        defaultValue={service.price}
        placeholder="Ціна, ₴"
        aria-label="Ціна, ₴"
        required
      />
      <Input
        data-area="price2"
        name="price_secondary"
        type="number"
        min={0}
        step={1}
        inputMode="numeric"
        defaultValue={service.price_secondary ?? ''}
        placeholder="—"
        aria-label="Друга ціна, ₴"
      />
      <Group data-area="actions">
        <Button type="submit" disabled={pending || !dirty}>
          Зберегти
        </Button>
        <VisibilityButton
          isActive={service.is_active}
          onToggle={() => run(() => setServiceActive(service.id, !service.is_active))}
        />
        <Button
          type="button"
          $variant="danger"
          $square
          disabled={pending}
          onClick={handleDelete}
          aria-label={`Видалити «${service.name}»`}
          title="Видалити"
        >
          ✕
        </Button>
      </Group>
    </ServiceForm>
  );
};

const AddService = ({ categoryId }: { categoryId: number }) => {
  const { pending, run } = useRunner();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.set('category_id', String(categoryId));
    run(
      () => createService(formData),
      () => form.reset()
    );
  };

  return (
    <NewServiceForm onSubmit={handleSubmit}>
      <NewServiceLabel data-area="order">Нова послуга</NewServiceLabel>
      <Input data-area="name" name="name" placeholder="Назва" aria-label="Назва" required />
      <Input data-area="desc" name="description" placeholder="Уточнення" aria-label="Уточнення" />
      <Input
        data-area="price"
        name="price"
        type="number"
        min={0}
        step={1}
        inputMode="numeric"
        placeholder="Ціна, ₴"
        aria-label="Ціна, ₴"
        required
      />
      <Input
        data-area="price2"
        name="price_secondary"
        type="number"
        min={0}
        step={1}
        inputMode="numeric"
        placeholder="—"
        aria-label="Друга ціна, ₴"
      />
      <Group data-area="actions">
        <Button type="submit" disabled={pending}>
          + Додати
        </Button>
      </Group>
    </NewServiceForm>
  );
};

const CategoryCard = ({
  category,
  services,
  isFirst,
  isLast,
}: {
  category: CategoryRow;
  services: ServiceRow[];
  isFirst: boolean;
  isLast: boolean;
}) => {
  const { pending, run } = useRunner();
  const [title, setTitle] = useState(category.title);
  const dirty = title.trim() !== category.title;

  const handleRename = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    run(() => updateCategory(category.id, title));
  };

  const handleDelete = () => {
    if (!window.confirm(`Видалити категорію «${category.title}»?`)) return;
    run(() => deleteCategory(category.id));
  };

  return (
    <Card>
      <CategoryHeader>
        <MoveButtons
          isFirst={isFirst}
          isLast={isLast}
          label={category.title}
          onMove={(direction) => run(() => moveCategory(category.id, direction))}
        />
        <CategoryTitleForm $hidden={!category.is_active} onSubmit={handleRename}>
          <Input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            aria-label="Назва категорії"
            required
          />
          {dirty && (
            <Button type="submit" disabled={pending}>
              Зберегти
            </Button>
          )}
        </CategoryTitleForm>
        {!category.is_active && <Badge>Прихована</Badge>}
        <Group>
          <VisibilityButton
            isActive={category.is_active}
            onToggle={() => run(() => setCategoryActive(category.id, !category.is_active))}
          />
          <Button
            type="button"
            $variant="danger"
            disabled={pending || services.length > 0}
            onClick={handleDelete}
            title={
              services.length > 0 ? 'Можна видалити лише порожню категорію' : 'Видалити категорію'
            }
          >
            Видалити
          </Button>
        </Group>
      </CategoryHeader>

      {services.length > 0 ? (
        <>
          <ColumnLabels>
            <span>Порядок</span>
            <span>Назва</span>
            <span>Уточнення</span>
            <span>Ціна, ₴</span>
            <span>2-га ціна</span>
            <span />
          </ColumnLabels>
          {services.map((service, i) => (
            <ServiceItem
              // Remount after every save so inputs pick up the stored values.
              key={`${service.id}-${service.updated_at}`}
              service={service}
              isFirst={i === 0}
              isLast={i === services.length - 1}
            />
          ))}
        </>
      ) : (
        <Empty>У цій категорії ще немає послуг.</Empty>
      )}

      <AddService categoryId={category.id} />
    </Card>
  );
};

const AddCategory = () => {
  const { pending, run } = useRunner();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    run(
      () => createCategory(formData),
      () => form.reset()
    );
  };

  return (
    <Card>
      <SectionTitle>Нова категорія</SectionTitle>
      <InlineForm onSubmit={handleSubmit}>
        <Input name="title" placeholder="Напр. Чоловіча епіляція" aria-label="Назва" required />
        <Button type="submit" disabled={pending}>
          + Створити
        </Button>
      </InlineForm>
    </Card>
  );
};

/* ------------------------------------------------------------------- root */

type AdminDashboardProps = {
  email: string;
  categories: CategoryRow[];
  services: ServiceRow[];
};

export const AdminDashboard = ({ email, categories, services }: AdminDashboardProps) => {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const run: Runner['run'] = (action, onSuccess) => {
    setError(null);
    startTransition(async () => {
      try {
        const result = await action();
        if (result.ok) onSuccess?.();
        else setError(result.error);
      } catch {
        setError('Щось пішло не так. Оновіть сторінку та спробуйте ще раз.');
      }
    });
  };

  return (
    <RunnerContext.Provider value={{ pending, run }}>
      <Page>
        <TopBar>
          <BrandTitle>Адмін-панель · Ціни</BrandTitle>
          <TopBarActions>
            <Email>{email}</Email>
            <TopLink href="/" target="_blank">
              Сайт ↗
            </TopLink>
            <form action={logout}>
              <Button type="submit" $variant="secondary">
                Вийти
              </Button>
            </form>
          </TopBarActions>
        </TopBar>

        <Layout>
          <Hint>
            Зміни одразу з&apos;являються на сайті. Приховані категорії та послуги не видно
            відвідувачам. Якщо заповнено «2-гу ціну», на сайті буде показано «₴ 650/500».
          </Hint>

          {categories.map((category, i) => (
            <CategoryCard
              key={`${category.id}-${category.title}`}
              category={category}
              services={services.filter((s) => s.category_id === category.id)}
              isFirst={i === 0}
              isLast={i === categories.length - 1}
            />
          ))}

          <AddCategory />
        </Layout>

        {error && (
          <Toast role="alert">
            <ErrorText as="span" style={{ color: 'inherit' }}>
              {error}
            </ErrorText>
            <button type="button" onClick={() => setError(null)} aria-label="Закрити">
              ×
            </button>
          </Toast>
        )}
      </Page>
    </RunnerContext.Provider>
  );
};

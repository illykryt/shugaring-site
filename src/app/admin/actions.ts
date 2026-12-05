'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

import { getSupabaseAdmin, type ServiceRow } from '@/api/supabase';
import { getSupabaseAuth, isAdminEmail, requireAdmin } from '@/api/supabaseAuth';

export type ActionResult = { ok: true } | { ok: false; error: string };

const ok = (): ActionResult => ({ ok: true });
const fail = (error: string): ActionResult => ({ ok: false, error });

function refresh() {
  revalidatePath('/');
  revalidatePath('/admin');
}

/* ------------------------------------------------------------------ auth */

export type LoginState = { error: string | null };

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get('email') ?? '').trim();
  const password = String(formData.get('password') ?? '');

  if (!email || !password) return { error: 'Введіть email і пароль' };

  const supabase = await getSupabaseAuth();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });

  if (error || !data.user) return { error: 'Невірний email або пароль' };

  if (!isAdminEmail(data.user.email)) {
    await supabase.auth.signOut();
    return { error: 'Немає доступу' };
  }

  redirect('/admin');
}

export async function logout() {
  const supabase = await getSupabaseAuth();
  await supabase.auth.signOut();
  redirect('/admin/login');
}

/* ---------------------------------------------------------------- helpers */

const TRANSLIT: Record<string, string> = {
  а: 'a',
  б: 'b',
  в: 'v',
  г: 'h',
  ґ: 'g',
  д: 'd',
  е: 'e',
  є: 'ye',
  ж: 'zh',
  з: 'z',
  и: 'y',
  і: 'i',
  ї: 'yi',
  й: 'i',
  к: 'k',
  л: 'l',
  м: 'm',
  н: 'n',
  о: 'o',
  п: 'p',
  р: 'r',
  с: 's',
  т: 't',
  у: 'u',
  ф: 'f',
  х: 'kh',
  ц: 'ts',
  ч: 'ch',
  ш: 'sh',
  щ: 'shch',
  ь: '',
  ю: 'yu',
  я: 'ya',
  ы: 'y',
  э: 'e',
  ё: 'yo',
  ъ: '',
};

function slugify(title: string): string {
  const slug = title
    .toLowerCase()
    .split('')
    .map((ch) => TRANSLIT[ch] ?? ch)
    .join('')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return slug || 'category';
}

function parsePrice(value: FormDataEntryValue | null, { optional = false } = {}) {
  const raw = String(value ?? '').trim();
  if (raw === '') return optional ? null : NaN;
  const n = Number(raw);
  return Number.isInteger(n) && n >= 0 ? n : NaN;
}

function parseId(value: unknown): number {
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) throw new Error('Invalid id');
  return id;
}

/**
 * Move one row up/down within an ordered list and rewrite sort_order as 1..n,
 * which also repairs duplicate or gapped sort_order values.
 */
async function reorder(
  table: 'categories' | 'services',
  rows: { id: number; sort_order: number }[],
  id: number,
  direction: 'up' | 'down'
): Promise<ActionResult> {
  const index = rows.findIndex((row) => row.id === id);
  if (index === -1) return fail('Запис не знайдено');

  const target = direction === 'up' ? index - 1 : index + 1;
  if (target < 0 || target >= rows.length) return ok();

  const ordered = [...rows];
  [ordered[index], ordered[target]] = [ordered[target], ordered[index]];

  const supabase = getSupabaseAdmin();
  const updates = ordered
    .map((row, i) => ({ id: row.id, sort_order: i + 1, changed: row.sort_order !== i + 1 }))
    .filter((row) => row.changed);

  for (const row of updates) {
    const { error } = await supabase
      .from(table)
      .update({ sort_order: row.sort_order })
      .eq('id', row.id);
    if (error) return fail(error.message);
  }

  return ok();
}

/* ------------------------------------------------------------- categories */

export async function createCategory(formData: FormData): Promise<ActionResult> {
  await requireAdmin();

  const title = String(formData.get('title') ?? '').trim();
  if (!title) return fail('Вкажіть назву категорії');

  const supabase = getSupabaseAdmin();
  const { data: existing, error: listError } = await supabase
    .from('categories')
    .select('slug, sort_order');
  if (listError) return fail(listError.message);

  const baseSlug = slugify(title);
  const slugs = new Set(existing.map((c) => c.slug));
  let slug = baseSlug;
  for (let i = 2; slugs.has(slug); i++) slug = `${baseSlug}-${i}`;

  const sortOrder = Math.max(0, ...existing.map((c) => c.sort_order)) + 1;

  const { error } = await supabase
    .from('categories')
    .insert({ title, slug, sort_order: sortOrder, is_active: true });
  if (error) return fail(error.message);

  refresh();
  return ok();
}

export async function updateCategory(id: number, title: string): Promise<ActionResult> {
  await requireAdmin();

  const trimmed = title.trim();
  if (!trimmed) return fail('Назва не може бути порожньою');

  const { error } = await getSupabaseAdmin()
    .from('categories')
    .update({ title: trimmed })
    .eq('id', parseId(id));
  if (error) return fail(error.message);

  refresh();
  return ok();
}

export async function setCategoryActive(id: number, isActive: boolean): Promise<ActionResult> {
  await requireAdmin();

  const { error } = await getSupabaseAdmin()
    .from('categories')
    .update({ is_active: isActive })
    .eq('id', parseId(id));
  if (error) return fail(error.message);

  refresh();
  return ok();
}

export async function moveCategory(id: number, direction: 'up' | 'down'): Promise<ActionResult> {
  await requireAdmin();

  const { data, error } = await getSupabaseAdmin()
    .from('categories')
    .select('id, sort_order')
    .order('sort_order', { ascending: true })
    .order('id', { ascending: true });
  if (error) return fail(error.message);

  const result = await reorder('categories', data, parseId(id), direction);
  if (result.ok) refresh();
  return result;
}

export async function deleteCategory(id: number): Promise<ActionResult> {
  await requireAdmin();

  const supabase = getSupabaseAdmin();
  const categoryId = parseId(id);

  const { count, error: countError } = await supabase
    .from('services')
    .select('id', { count: 'exact', head: true })
    .eq('category_id', categoryId);
  if (countError) return fail(countError.message);
  if (count) return fail('Спочатку видаліть або перенесіть усі послуги з цієї категорії');

  const { error } = await supabase.from('categories').delete().eq('id', categoryId);
  if (error) return fail(error.message);

  refresh();
  return ok();
}

/* --------------------------------------------------------------- services */

type ServiceFields = Pick<ServiceRow, 'name' | 'description' | 'price' | 'price_secondary'>;

function readServiceFields(
  formData: FormData
): { ok: true; fields: ServiceFields } | { ok: false; error: string } {
  const name = String(formData.get('name') ?? '').trim();
  const description = String(formData.get('description') ?? '').trim() || null;
  const price = parsePrice(formData.get('price'));
  const priceSecondary = parsePrice(formData.get('price_secondary'), { optional: true });

  if (!name) return { ok: false, error: 'Вкажіть назву послуги' };
  if (price === null || Number.isNaN(price)) {
    return { ok: false, error: 'Ціна має бути цілим числом ≥ 0' };
  }
  if (priceSecondary !== null && Number.isNaN(priceSecondary)) {
    return { ok: false, error: 'Друга ціна має бути цілим числом ≥ 0 або порожньою' };
  }

  return { ok: true, fields: { name, description, price, price_secondary: priceSecondary } };
}

export async function createService(formData: FormData): Promise<ActionResult> {
  await requireAdmin();

  const categoryId = parseId(formData.get('category_id'));
  const parsed = readServiceFields(formData);
  if (!parsed.ok) return fail(parsed.error);

  const supabase = getSupabaseAdmin();
  const { data: existing, error: listError } = await supabase
    .from('services')
    .select('sort_order')
    .eq('category_id', categoryId);
  if (listError) return fail(listError.message);

  const sortOrder = Math.max(0, ...existing.map((s) => s.sort_order)) + 1;

  const { error } = await supabase.from('services').insert({
    ...parsed.fields,
    category_id: categoryId,
    sort_order: sortOrder,
    is_active: true,
  });
  if (error) return fail(error.message);

  refresh();
  return ok();
}

export async function updateService(id: number, formData: FormData): Promise<ActionResult> {
  await requireAdmin();

  const parsed = readServiceFields(formData);
  if (!parsed.ok) return fail(parsed.error);

  const { error } = await getSupabaseAdmin()
    .from('services')
    .update({ ...parsed.fields, updated_at: new Date().toISOString() })
    .eq('id', parseId(id));
  if (error) return fail(error.message);

  refresh();
  return ok();
}

export async function setServiceActive(id: number, isActive: boolean): Promise<ActionResult> {
  await requireAdmin();

  const { error } = await getSupabaseAdmin()
    .from('services')
    .update({ is_active: isActive, updated_at: new Date().toISOString() })
    .eq('id', parseId(id));
  if (error) return fail(error.message);

  refresh();
  return ok();
}

export async function moveService(id: number, direction: 'up' | 'down'): Promise<ActionResult> {
  await requireAdmin();

  const supabase = getSupabaseAdmin();
  const serviceId = parseId(id);

  const { data: service, error: findError } = await supabase
    .from('services')
    .select('category_id')
    .eq('id', serviceId)
    .single();
  if (findError) return fail(findError.message);

  const { data, error } = await supabase
    .from('services')
    .select('id, sort_order')
    .eq('category_id', service.category_id)
    .order('sort_order', { ascending: true })
    .order('id', { ascending: true });
  if (error) return fail(error.message);

  const result = await reorder('services', data, serviceId, direction);
  if (result.ok) refresh();
  return result;
}

export async function deleteService(id: number): Promise<ActionResult> {
  await requireAdmin();

  const { error } = await getSupabaseAdmin().from('services').delete().eq('id', parseId(id));
  if (error) return fail(error.message);

  refresh();
  return ok();
}

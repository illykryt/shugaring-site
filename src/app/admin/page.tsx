import { getSupabaseAdmin } from '@/api/supabase';
import { requireAdmin } from '@/api/supabaseAuth';
import { AdminDashboard } from '@/components/Admin';

export default async function AdminPage() {
  const user = await requireAdmin();

  // Admin sees everything, including hidden (is_active = false) rows.
  const supabase = getSupabaseAdmin();
  const [categoriesRes, servicesRes] = await Promise.all([
    supabase
      .from('categories')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('id', { ascending: true }),
    supabase
      .from('services')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('id', { ascending: true }),
  ]);

  if (categoriesRes.error) throw categoriesRes.error;
  if (servicesRes.error) throw servicesRes.error;

  return (
    <AdminDashboard
      email={user.email ?? ''}
      categories={categoriesRes.data}
      services={servicesRes.data}
    />
  );
}

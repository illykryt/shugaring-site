import { redirect } from 'next/navigation';

import { getAdminUser } from '@/api/supabaseAuth';
import { LoginForm } from '@/components/Admin';

export default async function AdminLoginPage() {
  if (await getAdminUser()) redirect('/admin');

  return <LoginForm />;
}

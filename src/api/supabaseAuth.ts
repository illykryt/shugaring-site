import 'server-only';

import { createServerClient } from '@supabase/ssr';
import type { User } from '@supabase/supabase-js';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { cache } from 'react';

import type { Database } from '@/api/supabase';

function getEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error(
      'Missing Supabase env vars: set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY'
    );
  }

  return { url, anonKey };
}

/**
 * Cookie-backed Supabase client used only for authentication (sign in / sign out /
 * reading the current user). Data writes go through `getSupabaseAdmin()` after
 * `requireAdmin()` has verified the session.
 */
export async function getSupabaseAuth() {
  const { url, anonKey } = getEnv();
  const cookieStore = await cookies();

  return createServerClient<Database>(url, anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // Called from a Server Component, where cookies are read-only. Safe to
          // ignore: the proxy refreshes the session on every /admin request.
        }
      },
    },
  });
}

/** Only this email is allowed into /admin, even if other Supabase users exist. */
export function isAdminEmail(email: string | null | undefined): boolean {
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (!adminEmail) {
    throw new Error('Missing env var: set ADMIN_EMAIL to the administrator email');
  }
  return !!email && email.trim().toLowerCase() === adminEmail;
}

/** The signed-in admin, or null. Cached per request. */
export const getAdminUser = cache(async (): Promise<User | null> => {
  const supabase = await getSupabaseAuth();
  // getUser() validates the token with Supabase Auth (unlike getSession()).
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user || !isAdminEmail(data.user.email)) return null;
  return data.user;
});

/**
 * Guard for admin pages and server actions. Server actions are reachable via
 * direct POST, so every action must call this — a page-level check is not enough.
 */
export async function requireAdmin(): Promise<User> {
  const user = await getAdminUser();
  if (!user) redirect('/admin/login');
  return user;
}

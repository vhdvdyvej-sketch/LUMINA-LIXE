import { useEffect, useState } from 'react';
import { supabase } from '../services/supabase';
import type { User } from '../types';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(Boolean(supabase));
  const [error, setError] = useState('');

  useEffect(() => {
    const client = supabase;
    if (!client) return;
    let version = 0;
    let timer: ReturnType<typeof setTimeout>;

    // Leave the auth callback before calling SDK methods. Discard stale responses.
    const { data: { subscription } } = client.auth.onAuthStateChange((event, session) => {
      const current = ++version;
      clearTimeout(timer);
      if (!session) {
        setUser(null);
        setLoading(false);
        return;
      }
      if (event !== 'TOKEN_REFRESHED') {
        setUser(prev => prev?.id === session.user.id ? prev : null);
      }
      timer = setTimeout(async () => {
        try {
          const { data: { user: identity }, error } = await client.auth.getUser(session.access_token);
          if (error || !identity?.email || !identity.email_confirmed_at || identity.is_anonymous)
            throw new Error('Unverified session');
          const { data, error: denied } = await client.from('store_admins')
            .select('user_id').eq('user_id', identity.id).maybeSingle();
          if (current !== version) return;
          const email = identity.email;
          setUser(prev => ({
            id: identity.id, email, name: email.split('@')[0],
            orders: prev?.id === identity.id ? prev.orders : [],
            isAdmin: !denied && data?.user_id === identity.id
          }));
          setError(denied ? 'Admin access unavailable. Check database setup.' : '');
        } catch {
          if (current !== version) return;
          setUser(null);
          setError('Could not verify your session. Please sign in again.');
        } finally {
          if (current === version) setLoading(false);
        }
      }, 0);
    });
    return () => {
      version++;
      clearTimeout(timer);
      subscription.unsubscribe();
    };
  }, []);

  async function login(email: string, password: string) {
    if (!supabase) return;
    setLoading(true);
    setError('');
    try {
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (error) throw error;
    } catch {
      setError('Sign-in failed. Check your email, password and email confirmation.');
      setLoading(false);
    }
  }

  async function logout() {
    if (!supabase) return;
    setError('');
    try {
      const { error } = await supabase.auth.signOut({ scope: 'local' });
      if (error) throw error;
    } catch {
      setError('Sign-out failed. Check your connection and retry.');
    }
  }

  return { user, setUser, login, logout, loading, error };
}

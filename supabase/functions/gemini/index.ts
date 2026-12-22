import { createClient } from 'npm:@supabase/supabase-js@2.121.0';
import { getShoppingAssistantResponse, generateProductDescription, editProductImage } from './model.ts';

const headers = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const reply = (status: number, result: string | null = null) =>
  Response.json({ result }, { headers, status });

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers });
  if (req.method !== 'POST') return reply(405);
  const authorization = req.headers.get('Authorization');
  if (!authorization?.startsWith('Bearer ')) return reply(401);
  try {
    const client = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_ANON_KEY')!, {
      global: { headers: { Authorization: authorization } },
      auth: { persistSession: false, autoRefreshToken: false }
    });
    const { data: { user }, error } = await client.auth.getUser(authorization.slice(7));
    if (error || !user?.email_confirmed_at || user.is_anonymous) return reply(401);
    const body = await req.json();
    if (body.action === 'chat') {
      if (typeof body.query !== 'string' || body.query.length > 2000 ||
          !Array.isArray(body.products) || JSON.stringify(body.products).length > 50000) return reply(400);
      return reply(200, await getShoppingAssistantResponse(body.query, body.products) ?? null);
    }
    const { data, error: denied } = await client.from('store_admins')
      .select('user_id').eq('user_id', user.id).maybeSingle();
    if (denied || data?.user_id !== user.id) return reply(403);
    if (body.action === 'describe') {
      return reply(200, await generateProductDescription(body.name, body.category) ?? null);
    }
    if (body.action === 'edit') return reply(200, await editProductImage(body.image, body.prompt));
    return reply(400);
  } catch {
    return reply(502);
  }
});

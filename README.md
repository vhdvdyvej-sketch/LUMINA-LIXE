<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1666zAs1yRSjcyOtQ0pvrTi9lBc-_p7tU

## Local development

Use Node 22 or later. Run `npm ci`, `npm test`, `npx tsc --noEmit`, then `npm run dev`. Build with `npm run build`.
The default client connects to the LUMINA-LIXE project. For an isolated environment copy .env.example to .env.local, set both values and apply the SQL migration to that project once. Use only the HTTPS project URL and a publishable key. Never put a secret or service role key in Vite.

## Login and administrator access

Keep email confirmation enabled in Supabase Auth. Configure the Site URL to match the deployed storefront and configure production SMTP before inviting customers. Sign up on Account, confirm your email, then sign in. The Supabase client manages session persistence and refresh. The app checks the current identity with Auth and reads only the caller's membership row. Sign Out ends the local session.

The migration in supabase/migrations creates store_admins and store_products. It has already been applied via SQL Editor to the default project. If adopting CLI migrations there, reconcile migration history before pushing. Clients cannot write memberships. To appoint an administrator, verify the intended person's confirmed email and UUID in Authentication → Users, then run the following in the trusted SQL editor, replacing the placeholder.

```sql
insert into public.store_admins (user_id)
select id from auth.users
where id = '<verified-user-uuid>'::uuid and email_confirmed_at is not null
on conflict do nothing;
```

To revoke, delete that user's row from public.store_admins. Refresh the page to reload menu visibility. Product writes are checked on every request. Product edits are public catalog data. Dashboard metrics and order history are demo data. Checkout does not process real payments.

## Optional Gemini features

Deploy supabase/functions/gemini with the Supabase CLI and set GEMINI_API_KEY in Edge Function secrets. Rotate any key shipped in earlier browser builds. The assistant requires a confirmed session. Description and image requests additionally check store_admins using the user's JWT. Configure usage limits before enabling paid AI calls.

## Verification

The permission test runs the migration in disposable PostgreSQL with simulated Auth identities. In staging check that a wrong password fails, refreshing preserves login, a regular user cannot see admin controls, and an appointed admin can save an edit. Remove membership and verify saving is rejected even from an open dashboard. Sign out and confirm checkout requests sign-in.

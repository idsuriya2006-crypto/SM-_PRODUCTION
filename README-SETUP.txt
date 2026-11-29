SM PRODUCTION – WEBSITE PACKAGE
================================

Included:
- index.html: screenshot-inspired public storefront with Home, Categories, Products, About, Contact and WhatsApp order.
- supabase/schema.sql: database tables, public read policies, admin-only edit policies and product image bucket.
- supabase/functions/username-login/index.ts: username + password login endpoint.
- supabase/functions/create-admin/index.ts: one-time first-admin creation endpoint.

IMPORTANT CURRENT STATUS
------------------------
This package includes the public storefront design. It is prepared for Supabase, but it is NOT yet connected to a live database. Do not publish admin credentials or service-role keys in GitHub. The current Admin Login displays a setup notice; local browser-only sample editing is not a secure online admin system. Complete the Supabase steps below before enabling live admin features.

PUBLISH PUBLIC WEBSITE (GitHub Pages)
-------------------------------------
1. In your GitHub repository, replace the old root index.html with this package's index.html.
2. Commit the change to the main branch.
3. Repository must be Public for GitHub Pages on the free plan.
4. Settings > Pages > Deploy from a branch > main > /(root) > Save.
5. Open: https://idsuriya2006-crypto.github.io/SM--Production/

CONNECT DATABASE + ADMIN LATER
------------------------------
1. Create a Supabase project at https://supabase.com/.
2. Open SQL Editor and run all contents of supabase/schema.sql.
3. In Project Settings > API, copy Project URL and anon/public key. Never use the service_role key in browser code or GitHub.
4. Deploy both Edge Functions:
   supabase functions deploy create-admin
   supabase functions deploy username-login
5. Set function secrets in Supabase:
   SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, ADMIN_SETUP_SECRET
   Use Supabase CLI secrets command or the Supabase Dashboard's Edge Function secrets UI.
6. Call create-admin once using POST https://YOUR_PROJECT_REF.supabase.co/functions/v1/create-admin
   Headers: Content-Type: application/json
            x-admin-setup-secret: YOUR_LONG_RANDOM_SETUP_SECRET
   JSON body: {"email":"YOUR_ADMIN_EMAIL","password":"A_LONG_UNIQUE_PASSWORD","username":"YOUR_ADMIN_USERNAME"}
   Use a password of at least 10 characters. Keep the setup secret private. After creating the admin, rotate/remove ADMIN_SETUP_SECRET.
7. The username-login function maps username to the admin's email server-side and then signs in using Supabase Auth.

SECURITY NOTES
--------------
- Never commit passwords, service_role keys, setup secrets, or private API keys.
- RLS policies in schema.sql make products/categories/settings publicly readable and reserve changes for admins.
- Admin creation is intentionally not exposed as an open public sign-up form.
- The currently supplied index.html is the public design shell. The full online CRUD/admin interface still needs the Supabase client integration after the project URL/anon key and Edge Functions are configured.
- Product entries are intentionally empty: add only products you own or are authorized to distribute.
- WhatsApp contact is set to +91 79044 30378 and email to idsuriya2006@gmail.com.

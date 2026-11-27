# Ali's Friends Database
Public GitHub Pages form with four contact fields and a private Supabase database.
1. Create a new Supabase project in an EU region if available. Enable MFA.
2. Run setup.sql in SQL Editor.
3. Set project URL and publishable key in config.js. Never use a secret or service_role key.
4. In this repository, Settings > Pages > Deploy from a branch > main > / (root) > Save.
5. Submit fictional test data and verify in private Supabase Table Editor. Delete test record. Verify anonymous GET, PATCH and DELETE cannot access rows before sharing the link.
6. Share only the Pages URL. Keep Supabase access private.
Free plans have limits and may pause inactive projects. This starter has no server-side spam prevention; add CAPTCHA and rate limiting before broad distribution. No real data belongs in GitHub. Live database and security tests are required before launch.

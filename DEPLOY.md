# Deployment & Launch Plan: The Paradox of Choice

## 1. Domain Strategy
*   **Primary Domain:** `paradoxofchoice.web` (or `take-me-somewhere.else`).
*   **Setup:** Use Vercel Domains or Cloudflare for DNS management.
*   **SSL:** Automatically handled by Vercel/Netlify.

## 2. Supabase Setup (Database)
1.  Create a new project at [supabase.com](https://supabase.com).
2.  Run the following SQL in the SQL Editor to create the table:
    ```sql
    create type website_status as enum ('approved', 'pending', 'rejected');

    create table websites (
      id uuid default gen_random_uuid() primary key,
      url text unique not null,
      title text,
      status website_status default 'pending',
      created_at timestamp with time zone default timezone('utc'::text, now()) not null
    );

    -- Enable RLS
    alter table websites enable row level security;

    -- Allow public to read approved websites
    create policy "Allow public read-only for approved" on websites
      for select using (status = 'approved');

    -- Allow anyone to insert (submissions)
    create policy "Allow public insert for submissions" on websites
      for insert with check (status = 'pending');
    ```
3.  Add the `PUBLIC_SUPABASE_URL` and `PUBLIC_SUPABASE_ANON_KEY` to your Vercel/Netlify Environment Variables.

## 3. Vercel Deployment
1.  Push code to a GitHub repository.
2.  Import the project into Vercel.
3.  The project is pre-configured for Astro.
4.  Ensure `SSR` mode is active for API routes (`output: 'server'` or `'hybrid'` in `astro.config.mjs` if not using default). *Note: This project uses default static with serverless functions for APIs where specified.*

## 4. SEO & Growth
*   **Sitemap:** The `@astrojs/sitemap` integration is recommended.
*   **Social Sharing:** Ensure `public/og-image.jpg` is a high-contrast brutalist design.
*   **Launch:** Post to Hacker News, Product Hunt, and r/internetisbeautiful.

## 5. Maintenance
*   Review the `websites` table periodically in the Supabase Dashboard.
*   Change `status` from `pending` to `approved` to make submissions live.

# NAYAK SAMBALPURI BASTRALAYA - E-commerce Website

A Vercel-ready e-commerce website for a Sambalpuri cotton and silk saree shop.

## Features
- Professional responsive ecommerce homepage
- Product listing, search and category filter
- Product detail modal
- Cart
- QR/UPI checkout
- Customer order submission with transaction ID
- Admin panel: add/edit/delete products with image upload
- Supabase database + storage, so products added by owner show worldwide
- SEO metadata for shop-name search

## Important
The real UPI ID was not provided. Set it in `.env.local`:

```env
NEXT_PUBLIC_UPI_ID="client-upi-id@bank"
```

Default admin password is `Admin@123`. Change it before final launch.

## Supabase Setup
1. Create a free project at https://supabase.com
2. Open SQL Editor and run the SQL from `supabase-schema.sql`
3. Go to Storage and confirm bucket `product-images` exists
4. Go to Project Settings > API and copy:
   - Project URL -> `SUPABASE_URL`
   - service_role key -> `SUPABASE_SERVICE_ROLE_KEY`

## Local Run
```bash
npm install
cp .env.example .env.local
# edit .env.local with Supabase values + real UPI ID
npm run dev
```

Open http://localhost:3000
Admin: http://localhost:3000/admin

## Deploy to Vercel
1. Upload/push this folder to GitHub
2. Import project in Vercel
3. Add Environment Variables from `.env.example`
4. Click Deploy

## Google Search
After deployment:
- Buy a domain, connect it to Vercel
- Submit the domain in Google Search Console
- Submit `/sitemap.xml`
- Exact shop name should usually appear after indexing, often within 1-2 weeks.

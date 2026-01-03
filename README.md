# School Management (Next.js + Tailwind + Supabase)

## Quick start
```bash
cp .env.example .env.local
# fill Supabase URL + ANON KEY
npm install
npm run dev
```

### Supabase
- Run `schema.sql` in Supabase SQL editor to create tables/views/policies.
- Create a bucket if you plan to store files (optional).

### Zoom & WhatsApp
- API routes are stubbed at `src/app/api/zoom/attendance/route.ts` and `src/app/api/whatsapp/send/route.ts`.
- Add your credentials to `.env.local` when ready.

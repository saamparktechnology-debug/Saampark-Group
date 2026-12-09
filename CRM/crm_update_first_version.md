# Live setup (সংক্ষেপ)

- **আগে:** Node.js + MySQL চালু আছে কিনা দেখুন।
- `cd live/backend` → `npm install`
- `live/backend/.env` বানান: `DB_HOST`, `DB_PORT=3306`, `DB_USER`, `DB_PASSWORD`, `DB_NAME=saampark_live_test`, `PORT=5001`, `JWT_SECRET` (যেকোনো লম্বা string)
- `cd live/frontend` → `npm install`
- Frontend: `live/frontend/.env.local` — `NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:5001/api/v1`
- Backend চালান: `cd live/backend` → `npm run dev` (port **5001**)
- **Boot (backend start):** (1) SQL migrations → নতুন table; (2) CRM seed — খালি `leads` / `clients` / `tasks` / `projects`-এ `app_data` copy; (3) permissions setup — `modules`, `module_actions`, `permissions`, `company_modules`, `role_permissions`, `user_permissions` (data থাকলে skip)
- Frontend চালান: `cd live/frontend` → `npm run dev -- -p 3001` (port **3001**)
- ব্রাউজার: **http://localhost:3001**

`.env` / `.env.local` dev থেকে copy হয় না — নিজে বানাতে হবে।
# DEPLOY — Phase 0 (Contabo VPS)

These are the host-side steps for standing up the empty-but-running service.
Run as a sudo user. Assumes Node 20+, PostgreSQL, Redis, Nginx, PM2, certbot
are installed (you already run this stack for Sajawat).

## 1. PostgreSQL — create DB + user
```bash
sudo -u postgres psql <<'SQL'
CREATE USER breakathon WITH PASSWORD 'CHANGE_ME_STRONG';
CREATE DATABASE breakathon OWNER breakathon;
GRANT ALL PRIVILEGES ON DATABASE breakathon TO breakathon;
SQL
```

## 2. Code + env
```bash
cd /opt
git clone <your-repo> breakathon && cd breakathon/backend   # or rsync the folder
cp .env.example .env
nano .env   # fill DATABASE_URL, JWT_SECRET (openssl rand -hex 48), MARSHAL_DEFAULT_PASSWORD, CORS_ORIGINS
```

## 3. Install, generate, migrate, seed
```bash
npm ci
npx prisma generate
npx prisma migrate deploy        # applies committed migrations (creates schema)
npm run seed                     # creates marshals + EventSettings (needs MARSHAL_DEFAULT_PASSWORD)
```
> First time only, to create the initial migration locally (dev DB):
> `npx prisma migrate dev --name init` — commit the generated `prisma/migrations/` folder,
> then on the VPS you only ever run `migrate deploy`.

## 4. Build + run under PM2
```bash
npm run build
pm2 start ecosystem.config.cjs
pm2 save
pm2 startup    # follow the printed command once
```

## 5. Verify the service is up
```bash
curl -s http://127.0.0.1:4000/health
# -> {"success":true,"message":"Healthy","data":{"status":"up","env":"production"}}
curl -s http://127.0.0.1:4000/api/settings
# -> {"success":true,"message":"Event settings","data":{...}}
```

## 6. Nginx + TLS
```bash
sudo cp nginx.breakathon.conf /etc/nginx/sites-available/breakathon.mygendaphool.com
sudo ln -s /etc/nginx/sites-available/breakathon.mygendaphool.com /etc/nginx/sites-enabled/
sudo mkdir -p /var/www/breakathon /var/breakathon/uploads
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d breakathon.mygendaphool.com
```
(DNS A record for `breakathon.mygendaphool.com` must point to the VPS first.)

## 7. Redis
Already running for Sajawat. Point `REDIS_URL` at it (used from Phase 1 for the
email queue). Nothing else to do in Phase 0.

---

## Phase 0 done-checklist
- [ ] `curl /health` returns `status: up` (DB reachable)
- [ ] `curl /api/settings` returns the seeded EventSettings row
- [ ] Marshal accounts exist (`npx prisma studio` to eyeball)
- [ ] Stub endpoints return a clean 501 envelope, not a crash
      (`curl -X POST /api/registrations` -> `{"success":false,...}`)
- [ ] Service survives reboot (`pm2 resurrect` via startup hook)
- [ ] TLS valid on the subdomain

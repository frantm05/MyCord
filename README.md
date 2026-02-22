# MyCord (Self-hosted Discord-like MVP)

## Architecture plan (pre-implementation)
- **Web (`apps/web`)**: Next.js + Tailwind client with server/channel layout, auth pages, and voice overlay quality selector.
- **API (`apps/api`)**: NestJS REST + Socket.IO for auth, server/channel management, chat events, file presign + quarantine status.
- **SFU (`apps/sfu`)**: mediasoup-oriented service boundary for room join token issuance and room state.
- **Stateful infra**: PostgreSQL (primary data), Redis (presence/pubsub/rate limits), MinIO (attachments), ClamAV (scan worker target), coturn (TURN/STUN).

## Data model (tables + key relations)
- `User` 1:N `Session`, 1:N `Membership`, 1:N `Message`, 1:N `Presence`
- `Server` 1:N `Membership`, 1:N `Channel`
- `Membership` unique `(userId, serverId)` with role enum (`owner/admin/mod/member`)
- `Channel` (text/voice) 1:N `Message`
- `Message` 1:N `Reaction`, optional 1:N `FileObject`
- `FileObject` tracks object key, size, mime, scan status (`quarantined/clean/rejected`)

## WebSocket event list
- Client -> API:
  - `channel:join` `{ channelId }`
  - `message:send` `{ channelId, authorId, content }`
- API -> Client:
  - `message:new` full message payload
  - `message:ack` `{ tempId, messageId }`

## Quality profiles (Auto/High/Source)
- **Auto**: up to 720p / ~1200 kbps (adaptive)
- **High**: up to 1080p / ~2500 kbps
- **Source**: up to 2160p / ~8000 kbps; use mainly for screen share or LAN-grade uplink.
- Bandwidth implication: Source can consume **5–10 Mbps per stream** depending on motion/content.

## Optional watch party module (out-of-MVP)
For synchronized playback with larger audiences, add an optional HLS/LL-HLS media service. Keep this separate from live WebRTC calls (different latency and scaling profile).

## Run locally
1. `cp .env.example .env`
2. `pnpm install`
3. `docker compose up -d postgres redis minio clamav coturn`
4. `pnpm --filter @mycord/api prisma generate && pnpm --filter @mycord/api prisma db push`
5. `pnpm dev`

## Self-host on VPS
1. Install Docker + Docker Compose plugin.
2. Clone repo, copy `.env.example` to `.env`, rotate secrets.
3. `docker compose up -d --build`
4. Put API/Web/SFU behind reverse proxy (Caddy/Nginx), terminate TLS.

## Hardening checklist
- Enforce HTTPS + HSTS, secure cookies, strict CSP.
- Restrict firewall to 80/443 plus TURN ports.
- Enable Postgres + MinIO backups (examples below) and restore drills.
- Add fail2ban/rate limiting and audit logs.

## Backup commands
- Postgres: `docker exec -t <pg_container> pg_dump -U mycord mycord > backup.sql`
- MinIO: use `mc mirror` to encrypted object backup target.

## Verification per section
- Shared permissions/auth logic: `pnpm --filter @mycord/shared test`
- API smoke: `pnpm --filter @mycord/api test`
- Type checks: `pnpm -r lint`

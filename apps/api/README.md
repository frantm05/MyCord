# API (NestJS)

## MVP capabilities
- Email/password auth with Argon2.
- Server creation + invite join.
- Socket.IO messaging gateway.
- File presign endpoint with quarantine-first metadata.
- Voice quality profile API.

## Security defaults
- Helmet, validation pipes, CORS credentials mode.
- Cookie-based session id (`sid`, httpOnly).
- Ready for Redis-backed rate limits and CSRF middleware extension.

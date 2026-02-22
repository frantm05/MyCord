# SFU (mediasoup service boundary)

This service exposes room lifecycle endpoints and should be extended with mediasoup workers/transports.

## Current endpoints
- `GET /health`
- `POST /rooms/:roomId/join` => returns ephemeral room token

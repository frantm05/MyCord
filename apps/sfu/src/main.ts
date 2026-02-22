import express from "express";

const app = express();
app.use(express.json());

const rooms = new Map<string, { peers: Set<string> }>();

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "sfu", rooms: rooms.size });
});

app.post("/rooms/:roomId/join", (req, res) => {
  const room = rooms.get(req.params.roomId) ?? { peers: new Set<string>() };
  room.peers.add(req.body.peerId);
  rooms.set(req.params.roomId, room);
  res.json({ roomId: req.params.roomId, peers: room.peers.size, token: `sfu-${req.params.roomId}-${req.body.peerId}` });
});

app.listen(process.env.SFU_PORT ?? 5000, () => {
  console.log("SFU service listening");
});

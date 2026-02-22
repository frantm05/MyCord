import { Body, Controller, Get, Post, Req } from "@nestjs/common";
import { ServersService } from "./servers.service";

@Controller("servers")
export class ServersController {
  constructor(private servers: ServersService) {}

  @Post()
  create(@Req() req: any, @Body("name") name: string) {
    return this.servers.createServer(req.headers["x-user-id"], name);
  }

  @Post("join")
  join(@Req() req: any, @Body("inviteCode") inviteCode: string) {
    return this.servers.joinByInvite(req.headers["x-user-id"], inviteCode);
  }

  @Get("health")
  health() {
    return { ok: true, service: "servers" };
  }
}

import { Controller, Get } from "@nestjs/common";

@Controller("presence")
export class PresenceController {
  @Get("health")
  health() {
    return { ok: true, service: "presence", mode: "redis-pubsub" };
  }
}

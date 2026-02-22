import { Injectable } from "@nestjs/common";
import { RoleName } from "@prisma/client";
import { PrismaService } from "../common/prisma.service";

@Injectable()
export class ServersService {
  constructor(private prisma: PrismaService) {}

  async createServer(ownerId: string, name: string) {
    return this.prisma.server.create({
      data: {
        name,
        ownerId,
        inviteCode: crypto.randomUUID().slice(0, 8),
        memberships: { create: { userId: ownerId, role: RoleName.owner } },
        channels: { create: [{ name: "general", type: "text" }, { name: "Lobby", type: "voice" }] }
      }
    });
  }

  async joinByInvite(userId: string, inviteCode: string) {
    const server = await this.prisma.server.findUniqueOrThrow({ where: { inviteCode } });
    return this.prisma.membership.upsert({
      where: { userId_serverId: { userId, serverId: server.id } },
      update: {},
      create: { userId, serverId: server.id }
    });
  }
}

import { Module } from "@nestjs/common";
import { PrismaService } from "../common/prisma.service";
import { ServersController } from "./servers.controller";
import { ServersService } from "./servers.service";

@Module({
  controllers: [ServersController],
  providers: [ServersService, PrismaService]
})
export class ServersModule {}

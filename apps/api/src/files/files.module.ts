import { Module } from "@nestjs/common";
import { PrismaService } from "../common/prisma.service";
import { FilesController } from "./files.controller";

@Module({
  controllers: [FilesController],
  providers: [PrismaService]
})
export class FilesModule {}

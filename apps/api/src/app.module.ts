import { Module } from "@nestjs/common";
import { AuthModule } from "./auth/auth.module";
import { ChatModule } from "./chat/chat.module";
import { FilesModule } from "./files/files.module";
import { PresenceModule } from "./presence/presence.module";
import { PrismaService } from "./common/prisma.service";
import { ServersModule } from "./servers/servers.module";
import { VoiceModule } from "./voice/voice.module";

@Module({
  imports: [AuthModule, ServersModule, ChatModule, FilesModule, PresenceModule, VoiceModule],
  providers: [PrismaService]
})
export class AppModule {}

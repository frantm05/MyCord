import { PrismaService } from "../common/prisma.service";
import { ConnectedSocket, MessageBody, SubscribeMessage, WebSocketGateway, WebSocketServer } from "@nestjs/websockets";
import { Server, Socket } from "socket.io";

@WebSocketGateway({ cors: { origin: process.env.WEB_ORIGIN ?? "http://localhost:3000", credentials: true } })
export class ChatGateway {
  @WebSocketServer() server!: Server;

  constructor(private prisma: PrismaService) {}

  @SubscribeMessage("channel:join")
  joinChannel(@ConnectedSocket() socket: Socket, @MessageBody() payload: { channelId: string }) {
    socket.join(payload.channelId);
    return { channelId: payload.channelId };
  }

  @SubscribeMessage("message:send")
  async sendMessage(@ConnectedSocket() socket: Socket, @MessageBody() payload: { channelId: string; authorId: string; content: string }) {
    const message = await this.prisma.message.create({ data: payload });
    this.server.to(payload.channelId).emit("message:new", message);
    socket.emit("message:ack", { tempId: null, messageId: message.id });
    return message;
  }
}

import { Body, Controller, Post, Req } from "@nestjs/common";
import { PrismaService } from "../common/prisma.service";

@Controller("files")
export class FilesController {
  constructor(private prisma: PrismaService) {}

  @Post("presign")
  async presign(@Req() req: any, @Body() body: { mimeType: string; size: number }) {
    const maxUploadSize = Number(process.env.MAX_UPLOAD_SIZE ?? 100 * 1024 * 1024);
    if (body.size > maxUploadSize) return { error: "File too large", maxUploadSize };

    const key = `${req.headers["x-user-id"]}/${Date.now()}-${crypto.randomUUID()}`;
    const record = await this.prisma.fileObject.create({
      data: { key, mimeType: body.mimeType, size: body.size, uploaderId: req.headers["x-user-id"] }
    });

    return {
      fileId: record.id,
      key,
      uploadUrl: `/mock-s3/upload/${key}`,
      quarantine: true,
      status: record.status
    };
  }

  @Post("scan-result")
  updateScan(@Body() body: { fileId: string; clean: boolean }) {
    return this.prisma.fileObject.update({
      where: { id: body.fileId },
      data: { status: body.clean ? "clean" : "rejected" }
    });
  }
}

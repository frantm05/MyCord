-- Initial MVP schema managed by Prisma
CREATE TYPE "RoleName" AS ENUM ('owner', 'admin', 'mod', 'member');
CREATE TYPE "ChannelType" AS ENUM ('text', 'voice');
CREATE TYPE "AttachmentStatus" AS ENUM ('quarantined', 'clean', 'rejected');

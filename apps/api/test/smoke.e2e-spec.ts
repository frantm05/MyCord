import { INestApplication } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import request from "supertest";
import { PresenceModule } from "../src/presence/presence.module";

describe("smoke", () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [PresenceModule] }).compile();
    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("GET /presence/health", async () => {
    await request(app.getHttpServer()).get("/presence/health").expect(200).expect({ ok: true, service: "presence", mode: "redis-pubsub" });
  });
});

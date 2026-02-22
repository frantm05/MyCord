import * as argon2 from "argon2";

describe("argon2 auth", () => {
  it("hashes and verifies password", async () => {
    const hash = await argon2.hash("supersecret");
    await expect(argon2.verify(hash, "supersecret")).resolves.toBe(true);
    await expect(argon2.verify(hash, "wrong")).resolves.toBe(false);
  });
});

import { describe, it, expect, beforeEach } from "vitest";
import { UserService } from "@/app/services/UserService";
import prismaMock from "@/__tests__/helpers/prisma";
import { ApiError } from "@/types/shared/api.types";

describe("UserService", () => {
  let service: UserService;
  const now = new Date("2026-01-01T00:00:00.000Z");

  beforeEach(() => {
    service = new UserService(prismaMock);
  });

  it("returns the current user profile", async () => {
    prismaMock.user.findUnique.mockResolvedValue({
      id: "user-1",
      name: "Ada",
      email: "ada@example.com",
      emailVerified: true,
      image: null,
      createdAt: now,
      updatedAt: now,
    });

    const profile = await service.getMe("user-1");

    expect(profile).toEqual({
      id: "user-1",
      name: "Ada",
      email: "ada@example.com",
      emailVerified: true,
      image: null,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    });
    expect(prismaMock.user.findUnique).toHaveBeenCalledWith({ where: { id: "user-1" } });
  });

  it("throws 404 when the user is missing", async () => {
    prismaMock.user.findUnique.mockResolvedValue(null);

    await expect(service.getMe("missing")).rejects.toBeInstanceOf(ApiError);
    await expect(service.getMe("missing")).rejects.toMatchObject({ statusCode: 404 });
  });

  it("updates name and trims whitespace", async () => {
    prismaMock.user.findUnique.mockResolvedValue({
      id: "user-1",
      name: "Ada",
      email: "ada@example.com",
      emailVerified: true,
      image: null,
      createdAt: now,
      updatedAt: now,
    });
    prismaMock.user.update.mockResolvedValue({
      id: "user-1",
      name: "Ada Lovelace",
      email: "ada@example.com",
      emailVerified: true,
      image: null,
      createdAt: now,
      updatedAt: now,
    });

    const profile = await service.updateMe("user-1", { name: "  Ada Lovelace  " });

    expect(profile.name).toBe("Ada Lovelace");
    expect(prismaMock.user.update).toHaveBeenCalledWith({
      where: { id: "user-1" },
      data: { name: "Ada Lovelace" },
    });
  });
});

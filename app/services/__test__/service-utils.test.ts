import { describe, it, expect } from "vitest";
import { ApiError } from "@/types/shared/api.types";
import {
  assertOwnership,
  buildDateFilter,
  getPaginationMetadata,
  toNumber,
  toOptionalNumber,
} from "@/app/services/service-utils";

describe("service-utils", () => {
  it("toNumber maps nullish to 0", () => {
    expect(toNumber(null)).toBe(0);
    expect(toNumber(undefined)).toBe(0);
    expect(toNumber("12.5")).toBe(12.5);
  });

  it("toOptionalNumber maps nullish to undefined", () => {
    expect(toOptionalNumber(null)).toBeUndefined();
    expect(toOptionalNumber(undefined)).toBeUndefined();
    expect(toOptionalNumber(4)).toBe(4);
  });

  it("getPaginationMetadata computes pages", () => {
    expect(getPaginationMetadata(25, 2, 10)).toEqual({
      page: 2,
      limit: 10,
      total: 25,
      totalPages: 3,
      hasNextPage: true,
      hasPreviousPage: true,
    });
  });

  it("assertOwnership throws 404 on mismatch", () => {
    expect(() => assertOwnership("user-a", "user-b", "Note")).toThrow(ApiError);
    try {
      assertOwnership("user-a", "user-b", "Note");
    } catch (error) {
      expect(error).toBeInstanceOf(ApiError);
      expect((error as ApiError).statusCode).toBe(404);
      expect((error as ApiError).message).toBe("Note not found");
    }
  });

  it("assertOwnership allows matching ids", () => {
    expect(() => assertOwnership("user-a", "user-a", "Note")).not.toThrow();
  });

  it("buildDateFilter returns undefined when empty", () => {
    expect(buildDateFilter()).toBeUndefined();
  });

  it("buildDateFilter sets gte and lte", () => {
    const filter = buildDateFilter("2026-01-01", "2026-01-31");
    expect(filter?.gte).toEqual(new Date("2026-01-01"));
    expect(filter?.lte).toEqual(new Date("2026-01-31"));
  });
});

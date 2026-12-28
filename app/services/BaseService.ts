import { PrismaClient } from "@/generated/prisma";
import { ApiError } from "@/types/shared/api.types";
import {
  assertOwnership,
  buildDateFilter,
  getPaginationMetadata as buildPaginationMetadata,
  toNumber as parseNumber,
  toOptionalNumber as parseOptionalNumber,
} from "./service-utils";

/**
 * Base class for all services. Inject Prisma and reuse these helpers.
 * Ownership is user-scoped. Add company helpers later if you introduce tenancy.
 */
export abstract class BaseService {
  protected prisma: PrismaClient;

  constructor(prisma: PrismaClient) {
    this.prisma = prisma;
  }

  protected validateRequired(data: Record<string, unknown>, fields: string[]): void {
    const missing = fields.filter((field) => !data[field]);

    if (missing.length > 0) {
      throw new ApiError(`Missing required fields: ${missing.join(", ")}`, 400);
    }
  }

  protected validatePositiveNumber(value: number | undefined, fieldName: string): void {
    if (value !== undefined && value < 0) {
      throw new ApiError(`${fieldName} cannot be negative`, 400);
    }
  }

  protected validateStringLength(
    value: string | undefined,
    fieldName: string,
    minLength: number
  ): void {
    if (value && value.trim().length < minLength) {
      throw new ApiError(`${fieldName} must be at least ${minLength} characters`, 400);
    }
  }

  protected async ensureExists<T>(entity: T | null, errorMessage: string): Promise<T> {
    if (!entity) {
      throw new ApiError(errorMessage, 404);
    }
    return entity;
  }

  protected ensureOwnership(entityUserId: string, requestUserId: string, entityName: string): void {
    assertOwnership(entityUserId, requestUserId, entityName);
  }

  protected toNumber(value: unknown): number {
    return parseNumber(value);
  }

  protected toOptionalNumber(value: unknown): number | undefined {
    return parseOptionalNumber(value);
  }

  protected toISOString(date: Date | null | undefined): string | undefined {
    return date?.toISOString();
  }

  protected getPaginationMetadata(total: number, page: number, limit: number) {
    return buildPaginationMetadata(total, page, limit);
  }

  protected buildDateFilter(startDate?: string, endDate?: string) {
    return buildDateFilter(startDate, endDate);
  }

  protected async executeWithErrorHandling<T>(
    operation: () => Promise<T>,
    errorMessage: string
  ): Promise<T> {
    try {
      return await operation();
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError(
        `${errorMessage}: ${error instanceof Error ? error.message : "Unknown error"}`,
        500
      );
    }
  }
}

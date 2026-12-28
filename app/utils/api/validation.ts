import { z } from "zod";
import { NextRequest } from "next/server";
import { ApiError } from "@/types/shared/api.types";

interface ValidationResult<T> {
  success: boolean;
  data?: T;
  error?: string;
  issues?: z.ZodIssue[];
}

const QUERY_PARAMS_KEEP_AS_STRING = new Set([
  "search",
  "startDate",
  "endDate",
  "start",
  "end",
  "date",
  "label",
]);

export async function validateBody<T>(request: NextRequest, schema: z.ZodSchema<T>): Promise<T> {
  try {
    const body = await request.json();
    const result = schema.safeParse(body);

    if (!result.success) {
      const firstError = result.error.issues[0];
      throw new ApiError(firstError?.message || "Invalid request body", 400);
    }

    return result.data;
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new ApiError("Invalid JSON", 400);
    }
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError("Failed to validate request body", 500);
  }
}

export function validateQuery<T>(request: NextRequest, schema: z.ZodSchema<T>): T {
  try {
    const searchParams = new URL(request.url).searchParams;
    const params: Record<string, unknown> = {};

    searchParams.forEach((value, key) => {
      if (QUERY_PARAMS_KEEP_AS_STRING.has(key)) {
        params[key] = value;
        return;
      }
      if (value === "true") {
        params[key] = true;
      } else if (value === "false") {
        params[key] = false;
      } else if (!isNaN(Number(value)) && value !== "") {
        params[key] = Number(value);
      } else {
        params[key] = value;
      }
    });

    const result = schema.safeParse(params);

    if (!result.success) {
      const firstError = result.error.issues[0];
      throw new ApiError(firstError?.message || "Invalid query parameters", 400);
    }

    return result.data;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError("Failed to validate query parameters", 500);
  }
}

export function validateSafe<T>(data: unknown, schema: z.ZodSchema<T>): ValidationResult<T> {
  const result = schema.safeParse(data);

  if (result.success) {
    return { success: true, data: result.data };
  }

  return {
    success: false,
    error: result.error.issues[0]?.message || "Invalid data",
    issues: result.error.issues,
  };
}

export function formatZodErrors(error: z.ZodError): Record<string, string> {
  const formatted: Record<string, string> = {};
  error.issues.forEach((issue) => {
    const path = issue.path.join(".");
    formatted[path] = issue.message;
  });
  return formatted;
}

import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@/generated/prisma";
import { PrismaNeon } from "@prisma/adapter-neon";
import {
  ApiError,
  ApiErrorResponse,
  getErrorMessage,
  getErrorStatusCode,
} from "@/types/shared/api.types";
import { auth } from "@/app/utils/auth/auth";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("DATABASE_URL environment variable is not set");

const adapter = new PrismaNeon({ connectionString });
const prisma = new PrismaClient({ adapter });

export function getPrisma(): PrismaClient {
  return prisma;
}

export function apiError(
  message: string,
  status: number = 500,
  code?: string
): NextResponse<ApiErrorResponse> {
  const body: ApiErrorResponse = { error: message };
  if (code) body.code = code;
  return NextResponse.json(body, { status });
}

export function apiSuccess<T>(data: T, status: number = 200): NextResponse<T> {
  return NextResponse.json(data, { status });
}

/**
 * Authenticated API wrapper: resolves Better Auth session, then calls handler with user id.
 */
export async function withAuth(
  request: NextRequest,
  handler: (userId: string) => Promise<NextResponse>
): Promise<NextResponse> {
  try {
    const session = await auth.api.getSession({
      headers: request.headers,
    });
    if (!session?.user?.id) {
      return apiError("Unauthorized", 401);
    }
    return await handler(session.user.id);
  } catch (error) {
    if (error instanceof ApiError) {
      return apiError(error.message, error.statusCode, error.code);
    }
    return apiError(getErrorMessage(error), getErrorStatusCode(error));
  }
}

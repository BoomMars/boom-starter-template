import { NextRequest } from "next/server";
import { UserService } from "@/app/services/UserService";
import { apiSuccess, getPrisma, withAuth } from "@/app/utils/api/api-helper";
import { validateBody } from "@/app/utils/api/validation";
import { UpdateUserProfileSchema } from "@/types/user/user.schemas";

const userService = new UserService(getPrisma());

export async function GET(request: NextRequest) {
  return withAuth(request, async (userId) => {
    const profile = await userService.getMe(userId);
    return apiSuccess(profile);
  });
}

export async function PATCH(request: NextRequest) {
  return withAuth(request, async (userId) => {
    const body = await validateBody(request, UpdateUserProfileSchema);
    const profile = await userService.updateMe(userId, body);
    return apiSuccess(profile);
  });
}

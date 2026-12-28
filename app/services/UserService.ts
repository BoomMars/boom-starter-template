import { BaseService } from "./BaseService";
import type { UpdateUserProfileInput, UserProfile } from "@/types/user/user.types";

export class UserService extends BaseService {
  async getMe(userId: string): Promise<UserProfile> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });
    const found = await this.ensureExists(user, "User not found");
    return this.toProfile(found);
  }

  async updateMe(userId: string, input: UpdateUserProfileInput): Promise<UserProfile> {
    await this.getMe(userId);

    const user = await this.prisma.user.update({
      where: { id: userId },
      data: {
        ...(input.name !== undefined ? { name: input.name.trim() } : {}),
        ...(input.image !== undefined ? { image: input.image } : {}),
      },
    });

    return this.toProfile(user);
  }

  private toProfile(user: {
    id: string;
    name: string;
    email: string;
    image: string | null;
    emailVerified: boolean;
    createdAt: Date;
    updatedAt: Date;
  }): UserProfile {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      image: user.image,
      emailVerified: user.emailVerified,
      createdAt: this.toISOString(user.createdAt) ?? user.createdAt.toISOString(),
      updatedAt: this.toISOString(user.updatedAt) ?? user.updatedAt.toISOString(),
    };
  }
}

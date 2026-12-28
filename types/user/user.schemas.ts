import { z } from "zod";

export const UpdateUserProfileSchema = z
  .object({
    name: z.string().trim().min(1, "Name is required").max(100).optional(),
    image: z.string().url("Image must be a valid URL").nullable().optional(),
  })
  .refine((data) => data.name !== undefined || data.image !== undefined, {
    message: "Provide at least one field to update",
  });

export type UpdateUserProfileBody = z.infer<typeof UpdateUserProfileSchema>;

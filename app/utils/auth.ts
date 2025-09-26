// app\utils\auth.ts

import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
// If your Prisma file is located elsewhere, you can change the path
import { PrismaClient } from "@/generated/prisma";
 
const prisma = new PrismaClient();

export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql", // Updated to postgresql
    }),

    emailAndPassword: {
        enabled: true, 
    },

    // Additional configuration for tire management
    session: {
        expiresIn: 60 * 60 * 24 * 7, // 7 days
        updateAge: 60 * 60 * 24, // 1 day
    },

    // User configuration
    user: {
        additionalFields: {
            role: {
                type: "string",
                defaultValue: "USER",
                // Could be "ADMIN", "MANAGER", "MECHANIC", "WAREHOUSE"
            }
        }
    }
});
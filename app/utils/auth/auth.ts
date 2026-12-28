import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { PrismaClient } from "@/generated/prisma";
import { PrismaNeon } from "@prisma/adapter-neon";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL environment variable is not set");
}

const authSecret = process.env.BETTER_AUTH_SECRET;
if (!authSecret) {
  throw new Error("BETTER_AUTH_SECRET environment variable is not set");
}

const authBaseURL = process.env.BETTER_AUTH_URL;
if (!authBaseURL) {
  throw new Error("BETTER_AUTH_URL environment variable is not set");
}

const googleClientId = process.env.GOOGLE_CLIENT_ID;
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET;
const googleOAuthConfigured =
  typeof googleClientId === "string" &&
  googleClientId.length > 0 &&
  typeof googleClientSecret === "string" &&
  googleClientSecret.length > 0;

const authAdapter = new PrismaNeon({ connectionString });
const prisma = new PrismaClient({ adapter: authAdapter });

export const auth = betterAuth({
  secret: authSecret,
  baseURL: authBaseURL,
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
  },

  ...(googleOAuthConfigured
    ? {
        socialProviders: {
          google: {
            clientId: googleClientId,
            clientSecret: googleClientSecret,
          },
        },
      }
    : {}),

  session: {
    expiresIn: 60 * 60 * 24 * 7,
    updateAge: 60 * 60 * 24,
  },

  plugins: [nextCookies()],
});

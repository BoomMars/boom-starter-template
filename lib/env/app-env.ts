function nonEmptyEnv(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

/**
 * True for local `next dev`, vitest, and Vercel Preview.
 * False for Vercel Production and local `next start`.
 */
export function isDevAuthEnvironment(): boolean {
  const vercelEnv =
    nonEmptyEnv(process.env.NEXT_PUBLIC_VERCEL_ENV) ?? nonEmptyEnv(process.env.VERCEL_ENV);
  if (vercelEnv) return vercelEnv !== "production";
  return process.env.NODE_ENV !== "production";
}

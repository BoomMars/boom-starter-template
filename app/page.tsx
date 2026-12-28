import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/app/utils/auth/auth";
import { Button } from "@/components/ui/button";

export default async function HomePage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session?.user) {
    redirect("/dashboard");
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6">
      <div className="max-w-lg text-center space-y-6">
        <p className="text-sm font-medium text-muted-foreground tracking-wide uppercase">
          Boom Starter
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-foreground">
          A ready-to-fork Next.js app
        </h1>
        <p className="text-muted-foreground text-lg">
          Better Auth, Prisma 7, shadcn/ui, and a service layer you already use. Sign in and
          start building your product.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Button asChild>
            <Link href="/login">Sign in</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/register">Create account</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}

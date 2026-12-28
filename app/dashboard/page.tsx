import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">You are signed in. Replace this page with your product.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>What is already wired</CardTitle>
            <CardDescription>Use these as the default path for new features.</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-2">
            <p>Better Auth email/password, Prisma User model, and `/api/user/me`.</p>
            <p>
              Services extend <code className="text-foreground">BaseService</code> and routes wrap{" "}
              <code className="text-foreground">withAuth</code>.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Next step</CardTitle>
            <CardDescription>Add a domain model, service, and API route.</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-2">
            <p>Hang relations off User in `prisma/schema`, then run `pnpm exec prisma migrate dev`.</p>
            <p>See CLAUDE.md for the request flow and how to add Company later.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

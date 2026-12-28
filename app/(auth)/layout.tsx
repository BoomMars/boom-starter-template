import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 bg-muted/30">
      <Link
        href="/"
        className="mb-8 text-lg font-bold text-foreground tracking-tight hover:text-primary transition-colors"
      >
        Boom Starter
      </Link>
      {children}
    </div>
  );
}

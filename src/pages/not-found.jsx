import { Link } from "wouter";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="text-center max-w-md w-full bg-card border border-border rounded-2xl p-8">
        <div className="flex items-center justify-center gap-3 mb-4">
          <AlertCircle className="w-8 h-8 text-destructive" />
          <h1 className="text-2xl font-bold text-foreground">404 — Page Not Found</h1>
        </div>
        <p className="text-muted-foreground text-sm mb-6">
          The page you are looking for does not exist.
        </p>
        <Link href="/">
          <button className="bg-primary hover:bg-primary/90 text-white font-medium px-6 py-2.5 rounded-full transition-all hover:scale-105">
            Go Home
          </button>
        </Link>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-[60vh] items-center justify-center bg-background px-4 py-24">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-[#0B3B6F]">
          Une erreur s'est produite
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          La page n'a pas pu être chargée correctement. Vous pouvez réessayer ou revenir à
          l'accueil.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-[#0B3B6F] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#092f59]"
          >
            Réessayer
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-lg border border-input bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Retour à l'accueil
          </Link>
        </div>
      </div>
    </main>
  );
}

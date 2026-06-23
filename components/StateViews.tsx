"use client";

import { FennecMark } from "@/components/FennecMark";

/** État de chargement — squelette thématique avec pulsation sablonneuse. */
export function LoadingState({ label }: { label?: string }) {
  return (
    <div className="relative min-h-[60vh] w-full overflow-hidden grain">
      <div className="mx-auto max-w-5xl px-6 py-24">
        <div className="flex items-center gap-3 text-sand-500">
          <FennecMark className="h-7 w-7 text-sand-500 animate-pulse" />
          <span className="font-display text-sm uppercase tracking-[0.25em]">
            {label ?? "Chargement"}
          </span>
        </div>
        <div className="mt-10 space-y-4">
          <div className="h-10 w-2/3 rounded-full bg-sand-200/70 animate-pulse" />
          <div className="h-4 w-full rounded-full bg-sand-200/50 animate-pulse" />
          <div className="h-4 w-5/6 rounded-full bg-sand-200/50 animate-pulse" />
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-48 rounded-3xl border border-sand-200 bg-sand-100/60 animate-pulse"
              style={{ animationDelay: `${i * 120}ms` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/** État d'erreur — message élégant et sobre. */
export function ErrorState({
  message,
  onRetry,
}: {
  message?: string;
  onRetry?: () => void;
}) {
  return (
    <div className="relative flex min-h-[50vh] w-full items-center justify-center px-6">
      <div className="max-w-md text-center">
        <FennecMark className="mx-auto h-12 w-12 text-terracotta-400" />
        <h2 className="mt-6 font-display text-2xl text-sand-900">
          Une ombre est passée
        </h2>
        <p className="mt-3 text-pretty text-sand-600">
          {message ??
            "Le contenu n'a pas pu être chargé. Le vent du désert brouille parfois les pistes."}
        </p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-terracotta-500 px-6 py-3 font-medium text-cream transition hover:bg-terracotta-600"
          >
            Réessayer
          </button>
        )}
      </div>
    </div>
  );
}

/** État vide — fallback de marque, sans appel à l'action inventé. */
export function EmptyState({
  title,
  message,
}: {
  title?: string;
  message?: string;
}) {
  return (
    <div className="relative flex min-h-[50vh] w-full items-center justify-center px-6">
      <div className="max-w-md text-center">
        <FennecMark className="mx-auto h-12 w-12 text-sand-300" />
        <h2 className="mt-6 font-display text-2xl text-sand-800">
          {title ?? "Rien par ici"}
        </h2>
        <p className="mt-3 text-pretty text-sand-600">
          {message ??
            "Aucun contenu n'est disponible pour le moment. Revenez explorer ces dunes plus tard."}
        </p>
      </div>
    </div>
  );
}

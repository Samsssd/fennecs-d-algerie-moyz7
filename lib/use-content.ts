"use client";

import { useEffect, useState } from "react";

export type ContentStatus = "loading" | "error" | "empty" | "populated";

export type AsyncState<T> = {
  data: T | null;
  status: ContentStatus;
  error: string | null;
};

/**
 * Charge un contenu asynchrone côté client et expose les quatre états
 * requis par l'interface : loading, error, empty, populated.
 */
export function useAsync<T>(fn: () => Promise<T>, deps: unknown[] = []): AsyncState<T> {
  const [state, setState] = useState<AsyncState<T>>({
    data: null,
    status: "loading",
    error: null,
  });

  useEffect(() => {
    let active = true;
    setState({ data: null, status: "loading", error: null });

    fn()
      .then((res) => {
        if (!active) return;
        const isEmpty = res == null || (Array.isArray(res) && res.length === 0);
        setState({
          data: res,
          status: isEmpty ? "empty" : "populated",
          error: null,
        });
      })
      .catch((err: unknown) => {
        if (!active) return;
        setState({
          data: null,
          status: "error",
          error: err instanceof Error ? err.message : "Une erreur est survenue.",
        });
      });

    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return state;
}

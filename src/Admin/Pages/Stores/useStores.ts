// src/stores/useStores.ts

import { useEffect, useState } from "react";
import type { Store } from "../../../Models/store";
import { storeRepository } from "../../../Repositories/storeRepository";

interface UseStoresOptions {
  page: number;
  recordsNumber?: number;
  language: string;
  filter?: string;
}

export const useStores = ({
  page,
  recordsNumber = 10,
  language,
  filter,
}: UseStoresOptions) => {
  const [stores, setStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    const fetchStores = async () => {
      setLoading(true);
      setError(null);

      const result = await storeRepository.getAll({
        Page: page,
        RecordsNumber: recordsNumber,
        language,
        Filter: filter?.trim() || undefined,
      });

      if (ignore) return;

      if (result.error) {
        setError(result.message ?? "An unexpected error occurred");
        setStores([]);
      } else {
        setStores(result.response ?? []);
      }
      setLoading(false);
    };

    fetchStores();

    return () => {
      ignore = true;
    };
  }, [page, recordsNumber, language, filter]);

  return { stores, loading, error };
};
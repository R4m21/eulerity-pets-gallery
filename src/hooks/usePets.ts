import { useEffect, useState } from "react";
import type { Pet } from "../types";

interface UsePetsResult {
  pets: Pet[];
  loading: boolean;
  error: string | null;
  isEmpty: boolean;
}

const API_URL = "https://eulerity-hackathon.appspot.com/pets";

export function usePets(): UsePetsResult {
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchPets = async () => {
      setLoading(true);
      setError(null);
      try {
        // from API
        const res = await fetch(API_URL, { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        const raw: Omit<Pet, "id">[] = await res.json();

        // Attach a stable synthetic ID using the image URL
        const withIds: Pet[] = raw.map((p) => ({
          ...p,
          created: new Date(p.created),
          id: btoa(p.url).replace(/[^a-zA-Z0-9]/g, ""),
        }));

        setPets(withIds);
      } catch (error: unknown) {
        if (error instanceof Error && error.name === "AbortError") return;
        setError(error instanceof Error ? error.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    };
    fetchPets();

    return () => controller.abort();
  }, []);

  return {
    pets,
    loading,
    error,
    isEmpty: !loading && !error && pets.length === 0,
  };
}

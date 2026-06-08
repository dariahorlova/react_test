import { useEffect, useState } from "react";
import { useDependencies } from "@/src/core/di/DependenciesContext";
import type { HomeData } from "../domain/home.models";

export function useHome() {
  const { homeRepository } = useDependencies();
  const [data, setData] = useState<HomeData | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    homeRepository.getHomeData().then((result) => {
      if (result.ok) setData(result.value);
    });
  }, [homeRepository]);

  function toggleExpanded(id: string) {
    setExpandedId((current) => (current === id ? null : id));
  }

  return { data, expandedId, toggleExpanded };
}

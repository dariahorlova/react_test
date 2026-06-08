import { useEffect, useState } from "react";
import { useDependencies } from "@/src/core/di/DependenciesContext";
import type { HomeData } from "../domain/home.models";

export function useHome() {
  const { homeRepository, authRepository } = useDependencies();
  const [data, setData] = useState<HomeData | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const currentUser = authRepository.getCurrentUser();
  const displayName =
    currentUser?.displayName ??
    currentUser?.email?.split("@")[0] ??
    "User";
  const initials = (
    currentUser?.displayName?.slice(0, 2) ??
    currentUser?.email?.slice(0, 2) ??
    "?"
  ).toUpperCase();
  const photoURL = currentUser?.photoURL ?? null;

  useEffect(() => {
    homeRepository.getHomeData().then((result) => {
      if (result.ok) setData(result.value);
    });
  }, [homeRepository]);

  function toggleExpanded(id: string) {
    setExpandedId((current) => (current === id ? null : id));
  }

  return { data, expandedId, toggleExpanded, displayName, initials, photoURL };
}

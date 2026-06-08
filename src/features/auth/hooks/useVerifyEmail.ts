import { useEffect, useState } from "react";
import { useDependencies } from "@/src/core/di/DependenciesContext";

const RESEND_COOLDOWN = 30;

export function useVerifyEmail() {
  const { authRepository } = useDependencies();
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  async function resend() {
    await authRepository.sendVerificationEmail();
    setCooldown(RESEND_COOLDOWN);
  }

  async function signOut() {
    await authRepository.signOut();
  }

  return { cooldown, resend, signOut };
}

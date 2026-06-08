import { useState } from "react";
import { useDependencies } from "@/src/core/di/DependenciesContext";

type Status = "idle" | "loading";

export function useSignIn() {
  const { authRepository } = useDependencies();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [emailTouched, setEmailTouched] = useState(false);
  const [passwordTouched, setPasswordTouched] = useState(false);

  const emailValid =
    email.length === 0 || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const passwordValid = password.length > 0;
  const formValid = email.length > 0 && password.length > 0 && emailValid;

  async function signIn() {
    if (!formValid) return;
    setStatus("loading");
    setError(null);
    const result = await authRepository.signInWithEmail(email, password);
    if (!result.ok) setError(result.error);
    setStatus("idle");
  }

  async function signInWithGoogle() {
    setStatus("loading");
    setError(null);
    const result = await authRepository.signInWithGoogle();
    if (!result.ok && result.error !== "cancelled") setError(result.error);
    setStatus("idle");
  }

  async function signInWithApple() {
    setStatus("loading");
    setError(null);
    const result = await authRepository.signInWithApple();
    if (!result.ok && result.error !== "cancelled") setError(result.error);
    setStatus("idle");
  }

  return {
    email,
    setEmail,
    password,
    setPassword,
    status,
    error,
    emailTouched,
    setEmailTouched,
    passwordTouched,
    setPasswordTouched,
    emailValid,
    passwordValid,
    formValid,
    signIn,
    signInWithGoogle,
    signInWithApple,
  };
}

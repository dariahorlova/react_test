import { useState } from "react";
import { useDependencies } from "@/src/core/di/DependenciesContext";

type Status = "idle" | "loading";

export function useSignUp() {
  const { authRepository } = useDependencies();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [emailTouched, setEmailTouched] = useState(false);
  const [passwordTouched, setPasswordTouched] = useState(false);

  const emailValid =
    email.length === 0 || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const passwordValid = password.length > 7;
  const formValid = email.length > 0 && password.length > 0 && emailValid;

  async function signUp() {
    if (!formValid) return;
    setStatus("loading");
    setError(null);
    const result = await authRepository.signUpWithEmail(email, password);
    if (!result.ok) setError(result.error);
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
    signUp,
  };
}

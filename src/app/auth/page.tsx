"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { storage } from "@/utils/storage";
import { LoginForm } from "@/components/ui/forms/LoginForm/LoginForm";

export default function AuthPage() {
  const router = useRouter();

  useEffect(() => {
    if (storage.isAuthenticated()) {
      router.replace("/dashboard");
    }
  }, [router]);

  return <LoginForm />;
}

"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/features/auth/hook/use-user.hook";

type AuthGuardProps = {
  children: React.ReactNode;
  requireAuth: boolean;
};

export default function AuthGuard({ children, requireAuth }: AuthGuardProps) {
  const router = useRouter();
  const { data: user, isPending, isError } = useUser();

  useEffect(() => {
    if (isPending) return;

    if (requireAuth && (isError || !user)) {
      router.replace("/login");
    }

    if (!requireAuth && user) {
      router.replace("/dashboard");
    }
  }, [user, isPending, isError, requireAuth, router]);

  if (isPending) return null;

  if (requireAuth && (isError || !user)) return null;
  if (!requireAuth && user) return null;

  return children;
}

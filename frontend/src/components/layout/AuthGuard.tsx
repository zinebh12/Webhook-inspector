
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/features/auth/hook/use-user.hook";

type AuthGuardProps = {
  children: React.ReactNode;
  requireAuth: boolean;
};

export default function AuthGuard({
  children,
  requireAuth,
}: AuthGuardProps) {
  const router = useRouter();
  const { data: user, isPending, isError } = useUser();

  const shouldRedirect = requireAuth
    ? isError || !user
    : !!user;

  useEffect(() => {
    if (isPending || !shouldRedirect) return;

    router.replace(requireAuth ? "/" : "/dashboard");
  }, [isPending, shouldRedirect, requireAuth, router]);

  if (isPending || shouldRedirect) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-app-background">
        <p className="text-text-secondary">Loading...</p>
      </div>
    );
  }

  return children;
}

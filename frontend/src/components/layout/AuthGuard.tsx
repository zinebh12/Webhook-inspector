"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/features/auth/hook/use-user.hook";

type AuthGuardProps = {
  children: React.ReactNode;
};

export default function AuthGuard({ children }: AuthGuardProps) {
  const router = useRouter();
  const { data: user, isPending, isError } = useUser();

  const isAuthenticated = !!user && !isError;

  useEffect(() => {
    if (!isPending && !isAuthenticated) {
      router.replace("/");
    }
  }, [isPending, isAuthenticated, router]);

  if (isPending || !isAuthenticated) {
    return <div>Checking authentication...</div>;
  }

  return children;
}

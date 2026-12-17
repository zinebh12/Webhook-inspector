"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/features/auth/hook/use-user.hook";

export default function RootPage() {
  const router = useRouter();
  const { data: user, isPending, isError } = useUser();

  useEffect(() => {
    if (isPending) return;

    router.replace(user && !isError ? "/dashboard" : "/register");
  }, [user, isPending, isError, router]);

  return null;
}

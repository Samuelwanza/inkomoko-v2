"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "./AuthProvider";

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const { session, isReady } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isReady) return;
    const isAuthRoute = pathname?.startsWith("/login");
    if (!session && !isAuthRoute) router.replace("/login");
    if (session && isAuthRoute) router.replace("/");
  }, [session, isReady, router, pathname]);

  if (!isReady) return null;
  if (!session) return null;
  return <>{children}</>;
}

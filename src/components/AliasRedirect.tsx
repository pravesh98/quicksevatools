"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export function AliasRedirect({
  to,
  label,
}: {
  to: string;
  label: string;
}) {
  const router = useRouter();

  useEffect(() => {
    router.replace(to);
  }, [router, to]);

  return (
    <div className="mx-auto max-w-xl px-4 py-12 text-center space-y-3">
      <h1 className="text-lg font-extrabold text-slate-900">
        Redirecting to {label}…
      </h1>
      <p className="text-xs text-slate-600">
        If you are not redirected automatically,{" "}
        <Link href={to} className="font-bold text-teal-700 underline">
          click here to open {label}
        </Link>
        .
      </p>
    </div>
  );
}

import type { ReactNode } from "react";

// The one layout seam: a centered ~520px column. Every page (home, future
// /work/*) renders inside this. Decorative layers (e.g. desktop-style icons)
// should be mounted as siblings in app/layout.tsx, not inside the column.
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[520px] flex-col px-6 py-24">
      {children}
    </main>
  );
}

import type { ReactNode } from "react";
import "../globals.css";

export default function FallbackLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt">
      <body>{children}</body>
    </html>
  );
}

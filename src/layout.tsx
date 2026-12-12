import type { ReactNode } from "react";
import { BackgroundCanvas } from "@/components/background-canvas";
import { SocialLinks } from "@/components/social-links";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen bg-canvas">
      <BackgroundCanvas />

      <main className="relative z-10 mx-auto max-w-2xl px-6 py-12 lg:py-20">
        {children}
      </main>

      <footer className="relative z-10 mx-auto max-w-2xl px-6 pb-12">
        <div className="h-px border-t border-dashed border-border" />
        <div className="mt-6">
          <SocialLinks />
        </div>
      </footer>
    </div>
  );
}

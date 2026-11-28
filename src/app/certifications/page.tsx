import type { Metadata } from "next";
import { Suspense } from "react";
import { Navbar } from "@/components/navbar";
import { AllCertificationsView } from "@/components/sections/all-certifications-view";

export const metadata: Metadata = {
  title: "Certifications",
  description:
    "A complete archive of professional certifications, technical workshops, and verified credentials earned by Aaron Kyle Efondo.",
  openGraph: {
    title: "Certifications | Aaron Kyle Efondo",
    description:
      "A complete archive of professional certifications, technical workshops, and verified credentials earned by Aaron Kyle Efondo.",
    url: "https://aaronkyle.dev/certifications",
  },
};

export default function CertificationsPage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground flex flex-col selection:bg-primary/20 selection:text-primary">
      {/* Top Sticky Navigation */}
      <Navbar />

      <main id="main-content" className="flex-1 flex flex-col">
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center text-xs font-mono text-muted-foreground">
              Loading certifications archive...
            </div>
          }
        >
          <AllCertificationsView />
        </Suspense>
      </main>
    </div>
  );
}

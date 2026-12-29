import type { Metadata } from "next";
import { Closing } from "@/components/closing";
import { PageHead } from "@/components/page-head";
import { PortfolioGrid } from "@/components/portfolio/portfolio-grid";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "SaaS products, internal systems, mobile apps, websites and AI tools from The Web Labs.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHead title="Portfolio">
        Save the projects closest to what you have in mind, then ask us about them together.
      </PageHead>
      <PortfolioGrid />
      <Closing />
    </>
  );
}

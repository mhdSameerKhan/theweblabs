import type { Metadata } from "next";
import { Closing } from "@/components/closing";
import { PageHead } from "@/components/page-head";
import { ServicePanels } from "@/components/service-panels";
import { WaysToWork } from "@/components/ways-to-work";

export const metadata: Metadata = {
  title: "Services",
  description:
    "SaaS products, custom software, mobile apps, websites, AI automation and cloud support: what you get with each, and what to send us first.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHead title="Software we design, build and run">
        What you get with each kind of work, and what to send us first.
      </PageHead>
      <ServicePanels />
      <WaysToWork />
      <Closing />
    </>
  );
}

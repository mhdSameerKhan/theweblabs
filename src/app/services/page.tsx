import type { Metadata } from "next";
import { Closing } from "@/components/closing";
import { PageHead } from "@/components/page-head";
import { ServicePanels } from "@/components/service-panels";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Marketing sites, online shops, web apps and site care: what you get with each, and what to send us first.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHead title="Sites, shops, apps and the care after">
        What you get with each kind of work, and what to send us first.
      </PageHead>
      <ServicePanels />
      <Closing />
    </>
  );
}

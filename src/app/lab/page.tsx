import type { Metadata } from "next";
import { LabBench } from "@/components/lab/lab-bench";
import { PageHead } from "@/components/page-head";

export const metadata: Metadata = {
  title: "Lab",
  description:
    "Working interface parts from The Web Labs: buttons, tabs, menus and loading states you can press, hold and drag.",
  alternates: { canonical: "/lab" },
};

export default function LabPage() {
  return (
    <>
      <PageHead title="The lab">
        Interface parts we built for this site. Use them as you would on a real page. The
        numbers under each one are the settings it runs on.
      </PageHead>
      <LabBench />
    </>
  );
}

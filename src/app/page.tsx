import { BuildScene } from "@/components/build-scene";
import { Closing } from "@/components/closing";
import { Hero } from "@/components/hero";
import { LabRail } from "@/components/lab/lab-rail";
import { ServicesStage } from "@/components/services-stage";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesStage />
      <BuildScene />
      <LabRail />
      <Closing />
    </>
  );
}

import { BuildScene } from "@/components/build-scene";
import { Closing } from "@/components/closing";
import { Hero } from "@/components/hero";
import { ProjectRail } from "@/components/portfolio/project-rail";
import { ServicesStage } from "@/components/services-stage";
import { StackBars } from "@/components/stack-bars";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesStage />
      <ProjectRail />
      <BuildScene />
      <StackBars />
      <Closing />
    </>
  );
}

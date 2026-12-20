import { ViewTransition } from "react";

import ComponentCarousel from "./_components/component-carousel";
import { getComponentPreviews } from "./_components/component-preview";
import IntroductionSection from "./_components/introduction-section";
import PortfolioFooter from "./_components/portfolio-footer";
import ProjectsSection from "./_components/projects-section";

export default async function Home() {
  const previews = await getComponentPreviews();

  return (
    <ViewTransition enter="home" default="none">
      <div className="@container px-6 sm:px-8">
        <div className="mx-auto max-w-142.5 pb-16 selection:bg-neutral-200" id="top">
          <main className="flex flex-col gap-10 pt-12 text-left sm:gap-12 sm:pt-20">
            <IntroductionSection />
            <ProjectsSection />
            <ComponentCarousel items={previews} />
          </main>
          <PortfolioFooter />
        </div>
      </div>
    </ViewTransition>
  );
}

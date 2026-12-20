import { ViewTransition } from "react";

import BitsAndPiecesSection from "./_components/bits-and-pieces-section";
import IntroductionSection from "./_components/introduction-section";
import ProjectsSection from "./_components/projects-section";

export default function Home() {
  return (
    <ViewTransition enter="home" default="none">
      <div className="@container px-6 sm:px-8">
        <div className="mx-auto max-w-142.5 pb-16 selection:bg-neutral-200" id="top">
          <main className="flex flex-col gap-10 pt-12 text-left sm:gap-12 sm:pt-20">
            <IntroductionSection />
            <ProjectsSection />
            <BitsAndPiecesSection />
          </main>
        </div>
      </div>
    </ViewTransition>
  );
}

// import BitsAndPiecesSection from "./_components/bits-and-pieces-section";
import IntroductionSection from "./_components/introduction-section";
// import ProjectsSection from "./_components/projects-section";

export default function Home() {
  return (
    <div className="@container px-5 sm:px-8">
      <div className="mx-auto max-w-140 pb-16 selection:bg-neutral-200" id="top">
        <main className="flex flex-col gap-12 pt-12 text-left sm:pt-20">
          <IntroductionSection />
          {/* <ProjectsSection /> */}
          {/* <BitsAndPiecesSection /> */}
        </main>
      </div>
    </div>
  );
}

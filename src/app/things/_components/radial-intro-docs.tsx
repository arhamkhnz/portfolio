import { radialIntroItems } from "@/app/_components/demos/radial-intro-items";

import item from "../../../../public/r/radial-intro.json";
import { Installation } from "./installation";
import { PropsTable } from "./props-table";
import { UsageExample } from "./usage-example";

const example = `import { RadialIntro } from "@/components/ui/radial-intro";

const items = [
${radialIntroItems.map(({ id, name, src }) => `  { id: ${id}, name: "${name}", src: "${src}" },`).join("\n")}
];

export function Example() {
  return <RadialIntro orbitItems={items} />;
}`;

const props = [
  ["orbitItems", "OrbitItem[]", "Required"],
  ["stageSize", "number", "320"],
  ["imageSize", "number", "60"],
];

export function RadialIntroDocs() {
  return (
    <div className="mt-3 flex min-w-0 flex-col gap-8 border-t border-neutral-200 pt-6">
      <Installation name={item.name} dependencies={item.dependencies} file={item.files[0]} />
      <section className="flex flex-col gap-3">
        <h2 className="font-[450]">Usage</h2>
        <p className="text-sm text-pretty text-neutral-600">
          Pass your images to <code>orbitItems</code>. The first image appears before the others fan out.
        </p>
        <UsageExample example={example} />
      </section>
      <section className="flex flex-col gap-3">
        <h2 className="font-[450]">Props</h2>
        <p className="text-sm text-pretty text-neutral-600">
          Each image needs a unique numeric <code>id</code>, a <code>name</code> for alt text and a <code>src</code>.
          Both sizes are in pixels.
        </p>
        <PropsTable rows={props} />
      </section>
      <p className="border-t border-neutral-200 pt-4 text-sm text-pretty text-neutral-500 [&_a]:underline [&_a]:decoration-neutral-300 [&_a]:underline-offset-4 [&_a:hover]:text-neutral-800">
        Inspired by{" "}
        <a
          href="https://www.framer.com/learn/resources/circular-intro-animation-in-framer/"
          target="_blank"
          rel="noopener"
        >
          Framer University’s circular intro
        </a>
        . Also available on{" "}
        <a href="https://v1.animate-ui.com/docs/components/community/radial-intro" target="_blank" rel="noopener">
          Animate UI
        </a>
        .
      </p>
    </div>
  );
}

import item from "../../../../public/r/playful-todolist.json";
import { Installation } from "./installation";
import { UsageExample } from "./usage-example";

const example = `import { PlayfulTodolist } from "@/components/ui/playful-todolist";

export function Example() {
  return <PlayfulTodolist />;
}`;

export function PlayfulTodolistDocs() {
  return (
    <div className="mt-3 flex min-w-0 flex-col gap-8 border-t border-neutral-200 pt-6">
      <Installation name={item.name} dependencies={item.dependencies} file={item.files[0]} />
      <section className="flex flex-col gap-3">
        <h2 className="font-[450]">Usage</h2>
        <p className="text-sm text-pretty text-neutral-600">
          Edit <code>checkboxItems</code> in the component to change the tasks or start with some checked.
        </p>
        <UsageExample example={example} />
      </section>
      <p className="border-t border-neutral-200 pt-4 text-sm text-pretty text-neutral-500 [&_a]:underline [&_a]:decoration-neutral-300 [&_a]:underline-offset-4 [&_a:hover]:text-neutral-800">
        Inspired by{" "}
        <a href="https://x.com/azhassan_/status/1927027648066207791" target="_blank" rel="noopener">
          A. Hassan’s concept
        </a>
        . Also available on{" "}
        <a href="https://v1.animate-ui.com/docs/components/community/playful-todolist" target="_blank" rel="noopener">
          Animate UI
        </a>
        .
      </p>
    </div>
  );
}

import item from "../../../../public/r/radial-menu.json";
import { CopyButton } from "./copy-button";
import { Installation } from "./installation";

const example = `"use client";

import { Copy, Pin } from "lucide-react";
import { RadialMenu } from "@/components/ui/radial-menu";

const items = [
  { id: 1, label: "Copy", icon: Copy },
  { id: 2, label: "Pin", icon: Pin },
];

export function Example() {
  return (
    <RadialMenu
      menuItems={items}
      onSelect={(item) => {
        console.log(item.label);
      }}
    >
      <div className="p-12">
        Right-click or long-press here
      </div>
    </RadialMenu>
  );
}`;

const props = [
  ["menuItems", "MenuItem[]", "Required"],
  ["children", "ReactNode", "Default trigger"],
  ["onSelect", "(item: MenuItem) => void", "—"],
  ["size", "number", "240"],
  ["iconSize", "number", "18"],
  ["bandWidth", "number", "50"],
  ["innerGap", "number", "8"],
  ["outerGap", "number", "8"],
  ["outerRingWidth", "number", "12"],
];

export function RadialMenuDocs() {
  return (
    <div className="mt-3 flex min-w-0 flex-col gap-8 border-t border-neutral-200 pt-6">
      <Installation name={item.name} dependencies={item.dependencies} file={item.files[0]} />
      <section className="flex flex-col gap-3">
        <h2 className="font-[450]">Usage</h2>
        <p className="text-sm text-pretty text-neutral-600">
          Pass your actions to <code>menuItems</code>. When someone picks one, <code>onSelect</code> receives that item.
        </p>
        <div className="rounded-lg border border-neutral-200 bg-neutral-100">
          <div className="flex items-center justify-between border-b border-neutral-200/80 py-1 pr-2 pl-3.5">
            <span className="text-[13px] text-neutral-600">example.tsx</span>
            <CopyButton text={example} label="Copy usage example" />
          </div>
          <pre className="p-3.5 text-xs leading-5 wrap-anywhere whitespace-pre-wrap sm:text-[13px]">
            <code>{example}</code>
          </pre>
        </div>
      </section>
      <section className="flex flex-col gap-3">
        <h2 className="font-[450]">Props</h2>
        <p className="text-sm text-pretty text-neutral-600">
          Each menu item needs a unique numeric ID, a label and a Lucide icon. All sizes are in pixels.
        </p>
        <table className="w-full text-left text-[13px] leading-5">
          <thead className="text-neutral-500">
            <tr>
              <th className="pb-2 font-normal">Prop</th>
              <th className="px-2 pb-2 font-normal">Type</th>
              <th className="pb-2 text-right font-normal">Default</th>
            </tr>
          </thead>
          <tbody>
            {props.map(([prop, type, value]) => (
              <tr key={prop} className="border-t border-neutral-200">
                <th scope="row" className="py-2 font-mono font-normal">
                  {prop}
                </th>
                <td className="px-2 py-2 font-mono text-neutral-600">{type}</td>
                <td className="py-2 text-right text-neutral-600">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <p className="border-t border-neutral-200 pt-4 text-sm text-pretty text-neutral-500 [&_a]:underline [&_a]:decoration-neutral-300 [&_a]:underline-offset-4 [&_a:hover]:text-neutral-800">
        Inspired by{" "}
        <a href="https://x.com/rankjay1/status/1987858513759199626" target="_blank" rel="noopener">
          Jay’s concept
        </a>
        . Also available on{" "}
        <a href="https://animate-ui.com/docs/components/community/radial-menu" target="_blank" rel="noopener">
          Animate UI
        </a>
        .
      </p>
    </div>
  );
}

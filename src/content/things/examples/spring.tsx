import { Spring, SpringElement, SpringProvider } from "@/components/ui/spring";

export function SpringLogo() {
  return (
    <SpringElement className="z-50">
      <img src="https://v1.animate-ui.com/icon-logo.png" alt="Animate UI" draggable={false} className="size-12 border" />
    </SpringElement>
  );
}

export function Example() {
  return (
    <SpringProvider>
      <Spring className="z-10 text-neutral-500" />
      <SpringLogo />
    </SpringProvider>
  );
}

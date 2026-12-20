import { RadialIntro } from "@/components/ui/radial-intro";

export const radialIntroItems = [
  { id: 1, name: "Smile", src: "https://arhamkhnz.com/images/smile-avatar.svg" },
  { id: 2, name: "Sun", src: "https://arhamkhnz.com/sun.svg" },
  { id: 3, name: "Paper plane", src: "https://arhamkhnz.com/paper-plane.svg" },
  { id: 4, name: "Heart", src: "https://arhamkhnz.com/heart.svg" },
  { id: 5, name: "Lightning", src: "https://arhamkhnz.com/lightning.svg" },
  { id: 6, name: "Planet", src: "https://arhamkhnz.com/planet.svg" },
  { id: 7, name: "Leaf", src: "https://arhamkhnz.com/leaf.svg" },
  { id: 8, name: "Sparkle", src: "https://arhamkhnz.com/sparkle.svg" },
  { id: 9, name: "Coffee", src: "https://arhamkhnz.com/coffee.svg" },
];

export function Example() {
  return <RadialIntro orbitItems={radialIntroItems} />;
}

import { Glide } from "@/components/ui/glide";

const APPS = [
  { id: 1, name: "Messages", src: "https://arhamkhnz.com/glide/messages.svg", allowed: true },
  { id: 2, name: "Calendar", src: "https://arhamkhnz.com/glide/calendar.svg", allowed: true },
  { id: 3, name: "Slack", src: "https://arhamkhnz.com/glide/slack.svg", allowed: true },
  { id: 4, name: "Instagram", src: "https://arhamkhnz.com/glide/instagram.svg", allowed: false },
  { id: 5, name: "YouTube", src: "https://arhamkhnz.com/glide/youtube.svg", allowed: false },
  { id: 6, name: "Discord", src: "https://arhamkhnz.com/glide/discord.svg", allowed: false },
];

export function Example() {
  return <Glide items={APPS} />;
}

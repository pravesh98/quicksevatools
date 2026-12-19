import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { SocialResizerTool } from "./SocialResizerTool";

export const metadata: Metadata = {
  title: "Instagram Reels (9:16), LinkedIn (4:5) & YouTube Image Resizer",
  description:
    "Crop and resize photos to Instagram Reels 9:16, LinkedIn 4:5 portrait, Square 1:1, or YouTube 16:9 thumbnail sizes locally in your browser.",
};

export default function SocialResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
          Reels &amp; LinkedIn Image Resizer
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          Export crisp 1080×1920, 1080×1350, 1080×1080, or 1280×720 graphics in one click.
        </p>
      </div>

      <AdSlot slotId="7777777777" format="horizontal" />
      <SocialResizerTool />
    </div>
  );
}

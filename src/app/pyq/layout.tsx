import type { Metadata } from "next";
import { PyqInstallPrompt } from "@/components/PyqInstallPrompt";

export const metadata: Metadata = {
  manifest: "/pyq-manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "QuickSeva PYQ",
    statusBarStyle: "default",
  },
  icons: {
    icon: "/pyq-icon-192.png",
    apple: "/pyq-icon-192.png",
  },
};

export default function PyqLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PyqInstallPrompt />
      {children}
    </>
  );
}

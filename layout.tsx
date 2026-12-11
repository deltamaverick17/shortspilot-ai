import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShortsPilot AI — Turn long videos into Shorts",
  description: "Create, edit and schedule YouTube Shorts from long videos.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

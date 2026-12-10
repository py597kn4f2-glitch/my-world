import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MY WORLD — Personal operating system",
  description: "One considered home for the things you are building, learning and shaping.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

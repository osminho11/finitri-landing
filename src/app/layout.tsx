import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Finitri — Your day is finite. Plan like it.",
  description:
    "Finitri helps you choose one Core priority, two supporting tasks, and a realistic place for everything else.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

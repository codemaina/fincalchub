import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FinCalcHub",
  description: "Free financial calculators and economic tools",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

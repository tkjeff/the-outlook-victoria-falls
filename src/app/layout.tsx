import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-display" });
export const metadata: Metadata = { title: "The Outlook @ Victoria Falls", description: "42-room luxury lodge in Victoria Falls. Rooms from $110, PAY 3 STAY 4. Book direct." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={inter.variable + " " + fraunces.variable}>{children}</body></html>;
}


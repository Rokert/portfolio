import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Julian — Senior Interactive Developer | Games · XR (VR/AR/MR) · Full-Stack Web",
  description:
    "Julian's portfolio. Senior Interactive Developer: games and XR (virtual, augmented and mixed reality) with Unity and C#, and full-stack web with React, Next.js, Node.js, Three.js and WebGPU. Proyectos de WebGPU, Three.js, Unity, iOS, e-commerce y herramientas creativas.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-(--background) text-(--foreground)">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}

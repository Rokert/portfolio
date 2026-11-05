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
  title: "Julian — Senior XR & Game Developer | Unity · C# · VR/AR · Meta Quest | WebGPU & Three.js",
  description:
    "Portfolio de Julian, Senior XR & Game Developer: Unity, C#, VR/AR, Meta Quest, WebGPU y Three.js. Proyectos de WebGPU, Three.js, Unity, iOS, e-commerce y herramientas creativas.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-(--background) text-(--foreground)">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fastlane Next-Gen Content Studio | Anti-Homogenization Engine",
  description: "Next-generation AI short-form content platform bypassing templates with frame-by-frame frontier generation and micro-expression authenticity.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#090d16] text-slate-100 min-h-screen antialiased selection:bg-indigo-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}

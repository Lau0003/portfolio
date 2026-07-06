import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Laura Acevedo — Web Developer & Automation Developer",
  description:
    "Systems Technologist and Bioengineer specialized in web development, AI-driven automation, and machine learning. Based in Medellín, Colombia.",
  keywords: [
    "web developer",
    "automation specialist",
    "machine learning",
    "n8n",
    "FastAPI",
    "React",
    "Next.js",
    "AI",
    "Colombia",
  ],
  openGraph: {
    title: "Laura Acevedo — Web Developer & Automation Developer",
    description:
      "Systems Technologist and Bioengineer specialized in web development, AI automation, and machine learning.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}

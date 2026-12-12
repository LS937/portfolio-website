import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Lavish Singla — Software Engineer",
  description:
    "Lavish Singla builds backend systems, deployment pipelines and AI agents. Final-year ECE student at PEC Chandigarh; previously Software Engineering Intern at NatWest Group.",
  authors: [{ name: "Lavish Singla" }],
  openGraph: {
    title: "Lavish Singla — Software Engineer",
    description: "Backend systems, deployment pipelines and AI agents that hold up in production.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#e6e6e1",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} antialiased`}>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}

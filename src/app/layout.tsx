import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

export const metadata: Metadata = {
  title: { default: `${site.name} | Full stack developer`, template: `%s | ${site.name}` },
  description: site.tagline,
  openGraph: { title: `${site.name} | Full stack developer`, description: site.tagline, type: "website" },
};

export const viewport: Viewport = { themeColor: "#0f1114" };

// Runs before the first paint. A saved choice wins, otherwise the device setting decides.
const MOTION_SCRIPT = `(function(){var m;try{m=localStorage.getItem("motion")}catch(e){}
if(m!=="on"&&m!=="off")m=matchMedia("(prefers-reduced-motion: reduce)").matches?"off":"on";
document.documentElement.dataset.motion=m})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION_SCRIPT }} />
      </head>
      <body className="font-sans text-[1.0625rem] leading-relaxed antialiased">{children}</body>
    </html>
  );
}

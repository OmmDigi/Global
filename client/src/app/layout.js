import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { MetaBodyScripts, MetaHead } from "@/components/MetaTags";
import { getCurrentPageMeta, toNextMetadata } from "@/lib/metaApi";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// SEO for every page (title, description, keywords, robots, canonical, Google site
// verification) and the tracking scripts (Google Tag Manager, Facebook Pixel) are managed
// in the Meta Admin panel (see src/lib/metaApi.js). Pages and layouts must not export their
// own `metadata`: it would override the panel's values.

/** Used only when the Meta Admin API can't be reached and nothing is cached yet. */
const fallbackMetadata = {
  title: "Global Technical Institute | Best Training Institute in Kolkata",
  description:
    "Global Technical Institute offers career-focused Teacher, Nursing, Physiotherapy, Lab Technician, ECG, X-Ray, OT & CMS & ED training courses in Kolkata.",
  verification: { google: "pOga9ZeGLQZuF7oJ-X0lnUxbHMoibKkMvWuEO3kcNtc" },
};

export async function generateMetadata() {
  const data = await getCurrentPageMeta();
  return data ? toNextMetadata(data) : fallbackMetadata;
}

export default async function RootLayout({ children }) {
  const data = await getCurrentPageMeta();
  return (
    <html lang="en">
      <head>{data && <MetaHead data={data} />}</head>

      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased overflow-x-hidden max-w-full`}
      >
        {data && <MetaBodyScripts scripts={data.scripts.bodyStart} />}
        {children}
        {data && <MetaBodyScripts scripts={data.scripts.bodyEnd} />}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Devanshu Dwivedi | Data Analyst",
  description: "Data Analyst portfolio — Python, SQL, Power BI, Excel and business intelligence projects.",
  metadataBase: new URL("https://devanshudwivedi619.github.io"),
  openGraph: {
    title: "Devanshu Dwivedi | Data Analyst",
    description: "Transforming raw data into meaningful insights and intelligent business decisions.",
    type: "website"
  },
  icons: { icon: "/Devanshu_Dwivedi_personal_portfolio/icon.svg" },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

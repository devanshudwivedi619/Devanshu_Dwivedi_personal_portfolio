import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Devanshu Dwivedi | Data Analyst & MIS Reporting",
  description: "Data Analyst portfolio featuring Excel, SQL, Power BI, Python, MIS reporting, business intelligence and operational analytics projects.",
  openGraph: {
    title: "Devanshu Dwivedi | Data Analyst",
    description: "MIS reporting, data validation and business intelligence dashboards built with Excel, SQL, Python and Power BI.",
    type: "website"
  },
  icons: { icon: "/Devanshu_Dwivedi_personal_portfolio/icon.svg" },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

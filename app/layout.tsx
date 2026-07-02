import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GoCRM — Manage. Grow. Succeed.",
  description:
    "GoCRM is the all-in-one CRM & ERP platform for SMBs and freelancers. Centralize sales, invoicing, inventory, projects and client relationships in one tool.",
  metadataBase: new URL("https://gocrm.example"),
  openGraph: {
    title: "GoCRM — Manage. Grow. Succeed.",
    description:
      "The all-in-one CRM & ERP for SMBs and freelancers. Sales, invoicing, inventory, projects — one platform.",
    type: "website",
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "DigitalFort — Buy. Sell. Secure.",
    template: "%s — DigitalFort",
  },
  description:
    "A considered marketplace for digital assets and professional digital solutions. Explore illustrative listings and discover services from DigitalFort.",
  openGraph: {
    title: "DigitalFort — Buy. Sell. Secure.",
    description:
      "A considered marketplace for digital assets and professional digital solutions.",
    siteName: "DigitalFort",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

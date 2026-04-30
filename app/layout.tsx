import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://closelog.com"),
  title: "Closelog — Postmortems don't prevent incidents. Completed action items do.",
  description:
    "The post-postmortem platform that ensures action items actually ship, detects recurring root causes automatically, and proves your team's reliability is improving.",
  openGraph: {
    title: "Closelog — Close the loop on postmortem action items",
    description:
      "70% of postmortem action items never get completed. Closelog tracks every action item from postmortem to pull request.",
    url: "https://closelog.com",
    siteName: "Closelog",
    images: ["/og.png"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Closelog — Close the loop on postmortem action items",
    description:
      "The post-postmortem platform that ensures action items actually ship.",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          defer
          data-domain=""
          src="https://plausible.io/js/script.js"
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Funding Solutions",
  description: "Funding options to fulfill your mission",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-gray-900 antialiased">
        <main>{children}</main>
      </body>
    </html>
  );
}

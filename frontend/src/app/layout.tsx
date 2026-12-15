import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PHLOX | Healthcare, Connected",
  description:
    "A personalized AI healthcare intelligence research platform."
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

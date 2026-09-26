import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tounes Alerts",
  description: "Crowdsourced infrastructure incident map for Tunisia",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}

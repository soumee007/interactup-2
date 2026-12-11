import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "InteractUp | Connect. Discover. Build. Lead.",
  description: "Discover opportunities, develop leadership, connect with communities and build your future with InteractUp.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

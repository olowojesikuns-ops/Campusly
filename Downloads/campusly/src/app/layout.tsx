import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";

export const metadata: Metadata = {
  title: "CAMPUSLY — Nigeria's Student Social Network",
  description: "Connect. Share. Belong. The social network for Nigerian university students.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-campus-bg text-campus-text antialiased">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}

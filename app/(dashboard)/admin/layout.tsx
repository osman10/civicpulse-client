import type { Metadata } from "next";
import "../../globals.css";
import DashboardShell from "./DashboardShell";

export const metadata: Metadata = {
  title: "CivicPulse Admin",
  description: "Manage CivicPulse service requests and operations.",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-screen">
        <DashboardShell>{children}</DashboardShell>
      </body>
    </html>
  );
}
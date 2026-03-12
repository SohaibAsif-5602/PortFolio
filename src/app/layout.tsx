import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import ConditionalNavbar from "@/components/ConditionalNavbar";

export const metadata: Metadata = {
  title: "Sohaib Asif | Software Engineer",
  description:
    "Portfolio of Sohaib Asif — Full-Stack Software Engineer specializing in React, Next.js, Node.js & .NET",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#18181b",
              color: "#ededed",
              border: "1px solid #27272a",
            },
          }}
        />
        <ConditionalNavbar />
        {children}
      </body>
    </html>
  );
}

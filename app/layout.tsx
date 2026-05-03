import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Profile Privacy Manager – Control What Recruiters See",
  description: "Monitor and manage your public profiles across tech recruiting platforms. Get alerts when your data exposure changes unexpectedly."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="53599221-087b-45ed-a4d7-bcdee4e3ca33"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ThemeLayout from "../components/ThemeLayout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "QR Menu",
  description: "Scan, browse, and order from your table.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <ThemeLayout>{children}</ThemeLayout>
      </body>
    </html>
  );
}

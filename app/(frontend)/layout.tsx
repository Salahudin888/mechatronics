import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navgation";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Mechatronics Engineering | Wollo University – KIOT",
    template: "%s | Mechatronics – Wollo University",
  },
  description:
    "Department of Mechatronics Engineering at Kiot-Kombolcha Institute of Technology, Wollo University. Combining mechanical engineering, electronics, robotics, automation, and AI.",
  keywords: [
    "Mechatronics",
    "Wollo University",
    "KIOT",
    "Robotics",
    "Automation",
    "Engineering",
    "Ethiopia",
  ],
  authors: [{ name: "Mechatronics Department – Wollo University" }],
  openGraph: {
    title: "Mechatronics Engineering | Wollo University – KIOT",
    description:
      "Engineering the intelligent future. Robotics, automation, electronics, and control systems at Wollo University.",
    type: "website",
    locale: "en_ET",
  },
};

type LayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: LayoutProps) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#020817] text-slate-100">
        <Navbar />
        <div className="flex-1">
          <Chatbot />
          {children}</div>
        <Footer />
      </body>
    </html>
  );
}

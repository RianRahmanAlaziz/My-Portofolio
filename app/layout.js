import { Aldrich } from "next/font/google";
import "./globals.css";
import "./nprogress.css";
import Header from "@/components/layouts/Header";

const aldrich = Aldrich({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-aldrich",
  display: "swap",
});

export const metadata = {
  title: "Rian Rahman Al -Aziz | Portofolio",
  description:
    "My name is Rian, I'm a web developer and I'm passionate about it.",
  author: "Rian Rahman Al -Aziz",
  siteUrl: "https://rianrahmanalaziz.vercel.app/",
  applicationName: "Rahman",
  keywords: [
    "rian",
    "Rian Rahman Al -Aziz",
  ],
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    url: "https://rianrahmanalaziz.vercel.app/",
    title: "Rian Rahman Al -Aziz | Portofolio",
    site_name: "Rian Rahman Al -Aziz | Portofolio",
    description: "My name is Rian, This is my portofolio website.",
    width: 1200,
    height: 630,
    images: [
      {
        alt: "Rian Rahman Al -Aziz Portofolio",
      },
    ],
    site_name: "Rian Rahman Al -Aziz | Portofolio",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${aldrich.variable}`}
      >
        <Header />
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "@/styles/style.css";
import "@/styles/fonts.css";
import "@/styles/web.css";
import "@/styles/ui.css";
import "@/styles/line-awesome-1.3.0/css/line-awesome.css";
import "./globals.css";
import { Inter, Playfair_Display } from "next/font/google";
import { cn } from "@/lib/utils";

const playfairDisplayHeading = Playfair_Display({subsets:['latin'],variable:'--font-heading'});

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
    title: {
        template: "%s - Musautop",
        default: "Musautop"
    },
    icons:{
        icon: "/assets/logo.jpg"
    },
    description: "Tout ce qu'il vous faut sur l'actualité",
    metadataBase: new URL('https://musautop.com'),
    alternates: { canonical: '/' },
    openGraph:{
        title: "Musautop",
        description: "Tout ce qu'il vous faut sur l'actualité",
        sitename: "Musautop",
        url: "https://musautop.com",
        images:[
            {
                url: "/assets/logo.png",
                height: 100,
                width: 100
            }
        ]
    }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", inter.variable, playfairDisplayHeading.variable)}>
      <body
        className={`antialiased w-screen! overflow-x-hidden!`}
      >
        {children}
      </body>
    </html>
  );
}

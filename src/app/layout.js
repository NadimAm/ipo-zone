

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import NavButtons from "@/components/NavButtons";
import IpoProvider from "./context/IpoContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "IPO-Zone",
  description: "",
  
};



export default function RootLayout({ children }) {
  return (
    <html lang="en" className="" suppressHydrationWarning>
    
      
      <body suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <IpoProvider>
      
        <Navbar/>
        <NavButtons/>
          <main>{children}</main>
          </IpoProvider>
        
      </body>
    </html>
  );
}

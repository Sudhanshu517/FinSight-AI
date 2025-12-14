import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "sonner";
import React from 'react';
import { Coffee, Heart, Github, Linkedin, Mail } from 'lucide-react';


const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Welth",
  description: "One stop Finance Platform",
};

export default function RootLayout({ children }) {
  const currentYear = new Date().getFullYear();
  return (
    <ClerkProvider>
      <html lang="en">
        <head>
          <link rel="icon" href="/logo-sm.png" sizes="any" />
        </head>
        <body className={`${inter.className}`}>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Toaster richColors />

         

   <footer className="bg-blue-50 py-6 border-t border-blue-100">
      <div className="container mx-auto px-4">
        
        {/* Top Section: Brand & Socials */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-4">
          {/* Left Side: Name/Brand */}
          <div className="text-gray-800 font-bold text-lg">
            Sudhanshu<span className="text-blue-500">.</span>
          </div>

          {/* Right Side: Social Links */}
          <div className="flex gap-5">
            <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors">
              <Github size={18} />
            </a>
            <a href="#" className="text-gray-500 hover:text-blue-700 transition-colors">
              <Linkedin size={18} />
            </a>
            <a href="#" className="text-gray-500 hover:text-red-500 transition-colors">
              <Mail size={18} />
            </a>
          </div>
        </div>

        {/* Divider - Reduced margin */}
        <div className="border-t border-blue-200 w-full mb-4"></div>

        {/* Bottom Section: Copyright & Crafted By */}
        <div className="flex flex-col md:flex-row justify-between items-center text-xs md:text-sm text-gray-600">
          <p>© {currentYear} Sudhanshu. All rights reserved.</p>
          
          <div className="flex items-center gap-2 mt-2 md:mt-0 font-medium">
            <span>Crafted with</span>
            <Heart size={14} className="text-red-500 fill-red-500 animate-pulse" />
            <span>and</span>
            <Coffee size={14} className="text-amber-700" />
            <span>by Sudhanshu</span>
          </div>
        </div>

      </div>
    </footer>
 


        </body>
      </html>
    </ClerkProvider>
  );
}

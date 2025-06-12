import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Poppins } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react"; // Updated import path
import { useEffect } from "react";

const poppins = Poppins({ 
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-poppins'
});

export default function App({ Component, pageProps }: AppProps) {
  useEffect(() => {
    // Add smooth scrolling behavior
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <div 
      id="root" 
      className={`${poppins.variable} font-sans min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900`}
    >
      <div className="relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-700"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        
        <Component {...pageProps} />
      </div>
      
      <Analytics />
      <SpeedInsights 
        sampleRate={0.8} 
        beforeSend={(data) => { 
          if (data.url.includes('/admin')) {
            return null;  
          }
          return data;
        }} 
      />
    </div>
  );
}

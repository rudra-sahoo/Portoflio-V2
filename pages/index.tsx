import Head from "next/head";
import { Home } from "@/components/home/Home";

export default function HomePage() {
  return (
    <>
      <Head>
        <title>Rudra | Building beautiful, functional websites for your business</title>
        <meta name="description" content="I am a full stack web developer experienced in MERN stack, crafting modern digital experiences" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="keywords" content="web developer, full stack, MERN stack, React, Node.js, MongoDB, modern web design, responsive design" />
        
        {/* Enhanced Open Graph meta tags */}
        <meta property="og:title" content="Rudra | Full Stack Developer" />
        <meta property="og:description" content="Building beautiful, functional websites for your business with modern technologies" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://duckbuck.app" />
        <meta property="og:image" content="https://duckbuck.app/og-image.jpg" />
        
        {/* Twitter Card meta tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Rudra | Full Stack Developer" />
        <meta name="twitter:description" content="Building beautiful, functional websites for your business" />
        <meta name="twitter:image" content="https://duckbuck.app/twitter-image.jpg" />
        
        {/* Additional SEO enhancements */}
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Rudra" />
        <link rel="canonical" href="https://duckbuck.app" />
        
        {/* Preload critical resources */}
        <link rel="preload" href="/fonts/poppins-regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </Head>
      
      <main className="relative z-10">
        <Home />
      </main>
    </>
  );
}

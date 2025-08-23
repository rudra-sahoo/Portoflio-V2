"use client";

import { Compare } from '@/components/ui/compare';
import { ContainerTextFlip } from '@/components/ui/container-text-flip';

export default function HeroSection() {
  return (
    <div className="intro-wrapper">
      <div className="intro">
        <div className="text-align-center" id="js-pin" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="max-width-small align-center">
            {/* Layout: Photo center, text right */}
            <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12">
              {/* Profile Image Compare - Center - Medium Size */}
              <div className="hero-photo-wrapper flex-shrink-0">
                <Compare
                  firstImage="/IMG_8178.jpg"
                  secondImage="/IMG-8276.jpg"
                  firstImageClassName="object-cover object-center"
                  secondImageClassname="object-cover object-center"
                  className="w-[200px] h-[200px] md:w-[250px] md:h-[250px] lg:w-[300px] lg:h-[300px] rounded-full"
                  slideMode="hover"
                  initialSliderPercentage={70}
                />
              </div>
              
              {/* Text Content - Right side */}
              <div className="text-left lg:text-left">
                <div className="margin-bottom margin-small">
                  {/* Main Heading */}
                  <div className="space-y-2">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-light text-white drop-shadow-lg whitespace-nowrap tracking-tight">
                      <span className="font-thin text-gray-300">Hey,</span>{" "}
                      <span className="font-medium text-white">I'm</span>{" "}
                      <span className="font-bold text-green-400">Rudra</span>
                      <span className="text-green-500 font-light">.</span>
                    </h1>
                    <div className="text-lg sm:text-xl lg:text-2xl text-gray-300 flex items-center whitespace-nowrap">
                      <span className="mr-2">I'm a</span>
                      <ContainerTextFlip
                        words={[
                          "Tech Enthusiast",
                          "Full Stack Developer", 
                          "Startup Enthusiast",
                          "DevOps Expert",
                          "Problem Solver",
                          "Tech Innovator"
                        ]}
                        interval={2500}
                        className="!bg-gradient-to-b !from-slate-900/90 !to-slate-800/70 !shadow-lg !shadow-purple-500/20 !border !border-purple-500/30 text-lg sm:text-xl lg:text-2xl !backdrop-blur-sm !text-white [&>*]:!text-white"
                        textClassName="!bg-gradient-to-r !from-purple-500 !via-orange-500 !to-blue-500 !bg-clip-text !text-transparent font-semibold"
                        animationDuration={800}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
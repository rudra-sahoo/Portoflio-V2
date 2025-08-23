import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugin
if (typeof window !== "undefined" && gsap) {
  gsap.registerPlugin(ScrollTrigger);
}

export const useGSAPScrollAnimation = () => {
  useEffect(() => {
    // Pin the intro text section
    ScrollTrigger.create({
      trigger: ".intro-wrapper",
      start: "top top",
      end: "bottom top",
      pin: ".text-align-center",
      pinSpacing: false,
    });

    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight + 550; // extend scroll distance
      const sections = document.querySelectorAll<HTMLElement>(".tabs_let-content");
      const projects = document.querySelectorAll<HTMLElement>(".tabs_project");
      const lastSectionIndex = sections.length - 1;

      sections.forEach((section, index) => {
        if (
          scrollPosition >= index * windowHeight &&
          scrollPosition < (index + 1) * windowHeight
        ) {
          section.classList.add("is-1");
          projects[index]?.classList.add("is-1");
        } else {
          if (index !== lastSectionIndex) {
            section.classList.remove("is-1");
            projects[index]?.classList.remove("is-1");
          }
        }
      });

      if (scrollPosition > lastSectionIndex * windowHeight) {
        sections[lastSectionIndex]?.classList.add("is-1");
        projects[lastSectionIndex]?.classList.add("is-1");
      } else {
        sections[lastSectionIndex]?.classList.remove("is-1");
        projects[lastSectionIndex]?.classList.remove("is-1");
      }
    };

    document.addEventListener("scroll", handleScroll);
    return () => document.removeEventListener("scroll", handleScroll);
  }, []);
};

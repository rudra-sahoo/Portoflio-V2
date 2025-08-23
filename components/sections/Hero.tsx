"use client";

export default function HeroSection() {
  return (
    <div className="intro-wrapper">
      <div className="intro">
        <div className="text-align-center" id="js-pin">
          <div className="max-width-small align-center">
            {/* Your Photo */}
            <div className="hero-photo-wrapper">
              <img 
                src="/IMG_8178.jpg" 
                alt="Rudra Sahoo" 
                className="hero-photo"
              />
            </div>
            <div className="margin-bottom margin-small">
              <h1 className="heading-style-h3">
                Hi, I'm <span className="light-green-underline">Rudra Sahoo</span>
              </h1>
              <h2 className="heading-style-subtitle">
                Full Stack Developer & UI/UX Enthusiast
              </h2>
            </div>
            <p className="text-size-medium">
              I create beautiful, functional web applications with modern technologies. 
              Passionate about clean code, user experience, and innovative solutions.
              <sup>*Currently available for freelance projects.</sup>
            </p>
            <div className="hero-skills">
              <span className="skill-tag">React</span>
              <span className="skill-tag">Next.js</span>
              <span className="skill-tag">TypeScript</span>
              <span className="skill-tag">Node.js</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
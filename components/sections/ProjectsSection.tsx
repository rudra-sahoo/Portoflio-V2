"use client";

interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
}

interface ProjectsSectionProps {
  projects: Project[];
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section className="section_tabs">
      <div className="padding-section-large">
        <div className="tabs_height">
          <div className="tabs_sticky-wrapper">
            <div className="tabs_container">
              <div className="tabs_component">
                <div className="tabs_left">
                  <div className="tabs_left-top">
                    {projects.map((project, index) => (
                      <div key={project.id} className={`tabs_let-content ${index === 0 ? 'is-1' : ''}`}>
                        <div className="project-header">
                          <h2 className="heading-style-h4 text-color-gray100">
                            {project.title}
                          </h2>
                          <div className="project-repo-link">
                            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="repo-link">
                              <span className="text-color-green">View Repository →</span>
                            </a>
                          </div>
                        </div>
                        <div className="tabs_line"></div>
                        <div className="project-tech-stack">
                          <h4 className="tech-title">Tech Stack:</h4>
                          <div className="technologies-grid">
                            {project.technologies.map((tech) => (
                              <span key={tech} className="tech-tag-left">{tech}</span>
                            ))}
                          </div>
                        </div>
                        <div className="project-links-section">
                          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="project-demo-link">
                            Live Demo
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="tabs_left-bottom">
                    <div className="button is-green is-secondary">
                      <div className="button-text">View All Projects</div>
                      <div className="button-circle-wrapper">
                        <div className="button-icon _1">
                          <svg height="100%" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M4.66699 11.3332L11.3337 4.6665" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"></path>
                            <path d="M4.66699 4.6665H11.3337V11.3332" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"></path>
                          </svg>
                        </div>
                        <div className="button-icon _2">
                          <svg height="100%" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M4.66699 11.3332L11.3337 4.6665" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"></path>
                            <path d="M4.66699 4.6665H11.3337V11.3332" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"></path>
                          </svg>
                        </div>
                      </div>
                      <div className="button-circlee background-color-green"></div>
                    </div>
                  </div>
                </div>
                <div className="tabs_right">
                  {projects.map((project, index) => (
                    <div key={project.id} className={`tabs_project ${index === 0 ? 'is-1' : ''}`}>
                      <div className="project-description-content">
                        <div className="project-description-header">
                          <h3 className="project-description-title">Project Overview</h3>
                        </div>
                        <div className="project-description-text">
                          <p className="description-paragraph">
                            {project.description}
                          </p>
                        </div>
                        <div className="project-features">
                          <h4 className="features-title">Key Features:</h4>
                          <ul className="features-list">
                            <li>Responsive design optimized for all devices</li>
                            <li>Modern tech stack with best practices</li>
                            <li>Clean, maintainable code structure</li>
                            <li>Optimized for performance and accessibility</li>
                          </ul>
                        </div>
                      </div>
                      <div className="project-image-preview">
                        <img 
                          src={project.image} 
                          alt={project.title}
                          className="project-preview-image"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

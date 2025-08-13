import Image from 'next/image';

interface Project {
  name: string;
  url: string;
  logo: string;
}

interface AboutProps {
  pretitle: string;
  title: string;
  description: string;
  highlightText?: string;
  tooltipImage?: string;
  tooltipImageAlt?: string;
  profileImage: string;
  profileImageAlt: string;
  projectsText?: string;
  projects?: Project[];
}

export default function About({
  pretitle,
  title,
  description,
  highlightText,
  tooltipImage,
  tooltipImageAlt,
  profileImage,
  profileImageAlt,
  projectsText,
  projects,
}: AboutProps) {
  return (
    <section className="about-section">
      <div className="about-container">
        <div className="about-card">
          <div className="about-content-grid">
            {/* Left Side - Text Content */}
            <div className="about-text-content">
              <div className="spacing-section">
                <div className="spacing-title">
                  {/* Pre-title */}
                  <div className="about-pretitle">
                    {pretitle}
                  </div>
                  
                  {/* Main Title */}
                  <h2 className="about-heading">
                    {title}
                  </h2>
                </div>
                
                {/* Body Text */}
                <div className="about-text-wrapper">
                  <div className="about-body-text">
                    {description.split('\n').map((paragraph, index) => {
                      // Check if this paragraph contains the highlight text
                      if (highlightText && paragraph.includes(highlightText)) {
                        const parts = paragraph.split(highlightText);
                        return (
                          <span key={index}>
                            {parts[0]}
                            <span className="about-highlight-text">
                              {highlightText}
                              {tooltipImage && tooltipImageAlt && (
                                <span className="about-tooltip">
                                  <Image
                                    src={tooltipImage}
                                    alt={tooltipImageAlt}
                                    width={700}
                                    height={420}
                                    className="about-tooltip-image"
                                  />
                                </span>
                              )}
                            </span>
                            {parts[1]}
                            {index < description.split('\n').length - 1 && <br />}
                          </span>
                        );
                      }
                      
                      return (
                        <span key={index}>
                          {paragraph}
                          {index < description.split('\n').length - 1 && <br />}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
            
            {/* Middle-Right Tilted Image */}
            <div className="about-image-content">
              <div className="about-profile-image-wrapper">
                <Image
                  src={profileImage}
                  alt={profileImageAlt}
                  width={400}
                  height={500}
                  className="about-profile-image"
                />
              </div>
            </div>
          </div>
          
          {/* Right-middle callout: arrow + text + logos - only render if projects exist */}
          {projects && projects.length > 0 && projectsText && (
            <div className="about-callout">
              <div className="about-callout-header">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  role="img"
                  className="about-callout-icon"
                  preserveAspectRatio="xMidYMid meet"
                  viewBox="0 0 256 256"
                >
                  <g fill="currentColor">
                    <path d="M152 80H56l48-48Z" opacity=".2"></path>
                    <path d="M200 216a88.1 88.1 0 0 1-88-88V88h40a8 8 0 0 0 5.66-13.66l-48-48a8 8 0 0 0-11.32 0l-48 48A8 8 0 0 0 56 88h40v40a104.11 104.11 0 0 0 104 104a8 8 0 0 0 0-16ZM104 43.31L132.69 72H75.31Z"></path>
                  </g>
                </svg>
                <span className="about-callout-text">{projectsText}</span>
              </div>
              <div className="about-projects-grid">
                {projects.map((project, index) => (
                  <a
                    key={index}
                    href={project.url}
                    target="_blank"
                    rel="noopener"
                    className="about-project-link"
                  >
                    <Image
                      src={project.logo}
                      alt={project.name}
                      width={50}
                      height={20}
                      className="about-project-image"
                    />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

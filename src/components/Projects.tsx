import { useEffect, useRef, useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { ExternalLink, Github } from "lucide-react";

export default function Projects() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState<{ [key: number]: number }>({});
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  // Initialize active image indices
  useEffect(() => {
    const initialIndices: { [key: number]: number } = {};
    portfolioData.projects.forEach((project) => {
      initialIndices[project.id] = 0;
    });
    setActiveImageIndex(initialIndices);
  }, []);

  // Auto-rotate images
  useEffect(() => {
    const intervals = portfolioData.projects.map((project) => {
      return setInterval(() => {
        setActiveImageIndex((prev) => ({
          ...prev,
          [project.id]:
            (prev[project.id] || 0 + 1) % (project.images.length || 1),
        }));
      }, 4000);
    });

    return () => intervals.forEach((interval) => clearInterval(interval));
  }, []);

  const nextImage = (projectId: number, imagesLength: number) => {
    setActiveImageIndex((prev) => ({
      ...prev,
      [projectId]: (prev[projectId] + 1) % imagesLength,
    }));
  };

  const prevImage = (projectId: number, imagesLength: number) => {
    setActiveImageIndex((prev) => ({
      ...prev,
      [projectId]:
        (prev[projectId] - 1 + imagesLength) % imagesLength,
    }));
  };

  return (
    <section
      id="projects"
      ref={ref}
      className="py-20 md:py-32 relative overflow-hidden"
    >
      {/* Modern gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-light to-white dark:from-slate-900 dark:via-slate-800 dark:to-slate-900"></div>
      <div className="absolute top-20 right-10 w-96 h-96 bg-green-primary/8 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-orange-accent/8 rounded-full blur-3xl -z-10 animate-pulse" style={{animationDelay: '2s'}}></div>

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-slate-dark via-green-primary to-orange-accent dark:from-white dark:via-green-primary dark:to-orange-accent bg-clip-text text-transparent mb-4">
            Featured Projects
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-green-primary via-orange-accent to-transparent rounded-full"></div>
        </div>

        {/* Projects Grid */}
        <div className="space-y-20">
          {portfolioData.projects.map((project, index) => (
            <div
              key={project.id}
              className={`transition-all duration-1000 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "md:grid-flow-dense" : ""
              }`}>
                {/* Image Section */}
                <div className={`${index % 2 === 1 ? "md:order-2" : ""}`}>
                  <div className="relative group">
                    {/* Image Carousel with modern card design */}
                    <div className="modern-card overflow-hidden shadow-2xl group relative">
                      <div className="absolute -inset-1 bg-gradient-to-r from-green-primary via-orange-accent to-green-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl blur"></div>
                      
                      <div className="relative bg-white dark:bg-slate-900 rounded-2xl overflow-hidden">
                        <div className="aspect-video flex items-center justify-center relative bg-gradient-to-br from-slate-light to-white dark:from-slate-800 dark:to-slate-900">
                          {project.images && project.images.length > 0 ? (
                            <>
                              <img
                                src={project.images[activeImageIndex[project.id] || 0]}
                                alt={project.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                onError={(e) => {
                                  e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%23e2e8f0' width='400' height='300'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' font-family='Arial' font-size='16' fill='%23475569'%3EProject Image%3C/text%3E%3C/svg%3E";
                                }}
                              />
                              {/* Image Counter with modern design */}
                              <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white px-4 py-2 rounded-full text-xs font-semibold border border-white/20">
                                {(activeImageIndex[project.id] || 0) + 1} / {project.images.length}
                              </div>
                            </>
                          ) : (
                            <div className="text-center">
                              <p className="text-gray-text dark:text-gray-400">No images available</p>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Navigation Buttons */}
                      {project.images && project.images.length > 1 && (
                        <>
                          <button
                            onClick={() => prevImage(project.id, project.images.length)}
                            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full backdrop-blur-md bg-white/80 dark:bg-slate-800/80 hover:bg-white dark:hover:bg-slate-700 text-slate-dark dark:text-white transition-all opacity-0 group-hover:opacity-100 z-10 hover:scale-110"
                          >
                            ←
                          </button>
                          <button
                            onClick={() => nextImage(project.id, project.images.length)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full backdrop-blur-md bg-white/80 dark:bg-slate-800/80 hover:bg-white dark:hover:bg-slate-700 text-slate-dark dark:text-white transition-all opacity-0 group-hover:opacity-100 z-10 hover:scale-110"
                          >
                            →
                          </button>
                        </>
                      )}
                    </div>

                    {/* Image Indicators */}
                    {project.images && project.images.length > 1 && (
                      <div className="flex gap-2 mt-5 justify-center">
                        {project.images.map((_, imgIndex) => (
                          <button
                            key={imgIndex}
                            onClick={() =>
                              setActiveImageIndex((prev) => ({
                                ...prev,
                                [project.id]: imgIndex,
                              }))
                            }
                            className={`rounded-full transition-all duration-300 ${
                              (activeImageIndex[project.id] || 0) === imgIndex
                                ? "w-7 h-2.5 bg-gradient-to-r from-green-primary to-orange-accent"
                                : "w-2 h-2 bg-gray-text/40 hover:bg-gray-text"
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Content Section */}
                <div className={`${index % 2 === 1 ? "md:order-1" : ""}`}>
                  <div className="space-y-5">
                    {/* Category Badge */}
                    <div className="inline-block">
                      <span className="px-4 py-2 rounded-full text-xs font-bold bg-gradient-to-r from-green-primary/20 to-orange-accent/20 text-green-primary border border-green-primary/50 hover:border-green-primary transition-colors">
                        ✨ {project.category}
                      </span>
                    </div>

                    {/* Title with gradient */}
                    <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-slate-dark to-green-primary dark:from-white dark:to-orange-accent bg-clip-text text-transparent">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-text dark:text-gray-300 leading-relaxed text-lg">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div>
                      <p className="text-sm font-bold text-slate-dark dark:text-white mb-3">
                        Tech Stack:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="skill-badge"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Hosting with icon */}
                    <p className="text-sm text-gray-text dark:text-gray-400">
                      <span className="font-semibold text-slate-dark dark:text-white">📦 Hosted on:</span> {project.hosting}
                    </p>

                    {/* Links */}
                    <div className="flex gap-4 pt-6">
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary flex items-center justify-center gap-2"
                      >
                        <ExternalLink size={18} />
                        Live Demo
                      </a>
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary flex items-center justify-center gap-2"
                      >
                        <Github size={18} />
                        View Code
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Divider */}
              {index < portfolioData.projects.length - 1 && (
                <div className="section-divider mt-16"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

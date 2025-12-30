import React, { useEffect, useRef, useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { Briefcase, Calendar } from "lucide-react";

export default function Experience() {
  const [isVisible, setIsVisible] = useState(false);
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

  return (
    <section
      id="experience"
      ref={ref}
      className="py-20 md:py-32 relative overflow-hidden"
    >
      {/* Modern gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-light via-white to-slate-light dark:from-slate-800 dark:via-slate-900 dark:to-slate-800"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-primary/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-orange-accent/10 rounded-full blur-3xl -z-10 animate-pulse" style={{animationDelay: '2s'}}></div>

      <div className="container">
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-slate-dark via-green-primary to-orange-accent bg-clip-text text-transparent mb-4">
            Work Experience
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-green-primary via-orange-accent to-transparent rounded-full"></div>
        </div>

        {/* Experience Timeline */}
        <div className="space-y-8">
          {portfolioData.experience.map((exp, index) => (
            <div
              key={index}
              className={`transition-all duration-1000 ${
                isVisible
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-10"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="modern-card p-6 md:p-8">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  {/* Left Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <Briefcase className="text-orange-accent" size={24} />
                      <h3 className="text-2xl font-bold text-slate-dark dark:text-white">
                        {exp.title}
                      </h3>
                    </div>
                    <p className="text-lg text-gray-text dark:text-gray-300 font-medium">
                      {exp.company}
                    </p>
                  </div>

                  {/* Duration */}
                  <div className="flex items-center gap-2 text-gray-text dark:text-gray-400">
                    <Calendar size={18} />
                    <span className="font-medium">{exp.duration}</span>
                  </div>
                </div>

                {/* Type and Location */}
                <div className="flex flex-wrap gap-3 mb-4">
                  <span className="px-3 py-1 bg-green-light text-green-primary rounded-full text-xs font-semibold">
                    {exp.type}
                  </span>
                </div>

                {/* Description */}
                <p className="text-gray-text dark:text-gray-300 leading-relaxed mb-4">
                  {exp.description}
                </p>

                {/* Technologies */}
                <div>
                  <p className="text-sm font-semibold text-slate-dark dark:text-white mb-3">
                    Technologies Used:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-slate-light dark:bg-slate-800 text-slate-dark dark:text-white rounded-lg text-xs font-medium border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Website Link */}
                {exp.website && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <a
                      href={exp.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-orange-accent hover:text-orange-accent/80 font-medium text-sm transition-colors"
                    >
                      Visit Company Website →
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              title: "Collaborative",
              description: "Experienced in working with teams using tools like Asana and Slack",
              icon: "👥",
            },
            {
              title: "Problem Solver",
              description: "Strong focus on solving complex technical challenges efficiently",
              icon: "🔧",
            },
          ].map((item, index) => (
            <div
              key={index}
              className={`transition-all duration-1000 ${
                isVisible
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-95"
              }`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-border text-center hover:shadow-lg transition-all duration-300">
                <div className="text-4xl mb-3">{item.icon}</div>
                <h4 className="text-lg font-semibold text-slate-dark dark:text-white mb-2">
                  {item.title}
                </h4>
                <p className="text-sm text-gray-text dark:text-gray-400">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

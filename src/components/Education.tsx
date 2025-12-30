import { useEffect, useRef, useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { Calendar } from "lucide-react";  
export default function Education() {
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
      id="education"
      ref={ref}
      className="py-20 md:py-32 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-light to-white dark:from-slate-900 dark:via-slate-800 dark:to-slate-900"></div>
      <div className="absolute top-0 left-0 w-96 h-96 bg-green-primary/10 rounded-full blur-3xl -z-10 animate-pulse"></div>

      <div className="container">
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-slate-dark via-green-primary to-orange-accent bg-clip-text text-transparent mb-4">
            Education
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-green-primary via-orange-accent to-transparent rounded-full"></div>
        </div>

        {/* Education Timeline */}
        <div className="space-y-6">
          {portfolioData.education.map((edu, index) => (
            <div
              key={index}
              className={`transition-all duration-1000 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="relative">
                {/* Timeline Line */}
                {index < portfolioData.education.length - 1 && (
                  <div className="hidden md:block absolute left-8 top-16 w-0.5 h-20 bg-gradient-to-b from-green-primary to-transparent"></div>
                )}

                {/* Card */}
                <div className="modern-card p-6 md:p-8 md:ml-24">
                  {/* Timeline Dot */}
                  <div className="hidden md:block absolute left-0 top-8 w-16 h-16 bg-white dark:bg-slate-900 rounded-full border-4 border-green-primary flex items-center justify-center -translate-x-1/2">
                    <span className="text-orange-accent text-xl">🎓</span>
                  </div>

                  {/* Content */}
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-xl md:text-2xl font-bold text-slate-dark dark:text-white">
                          {edu.degree}
                        </h3>
                        <p className="text-lg text-gray-text dark:text-gray-300 font-medium mt-1">
                          {edu.school}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-orange-accent font-semibold whitespace-nowrap">
                        <Calendar size={18} />
                        {edu.year}
                      </div>
                    </div>

                    {/* GPA removed per request */}

                    {/* Highlights */}
                    {edu.highlights && edu.highlights.length > 0 && (
                      <div className="pt-4 border-t border-border">
                        <p className="text-sm font-semibold text-slate-dark dark:text-white mb-2">
                          Highlights:
                        </p>
                        <ul className="space-y-1">
                          {edu.highlights.map((highlight, hIndex) => (
                            <li
                              key={hIndex}
                              className="flex items-center gap-2 text-gray-text dark:text-gray-400 text-sm"
                            >
                              <span className="w-1.5 h-1.5 bg-orange-accent rounded-full"></span>
                              {highlight}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Academic Achievements */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: "Subjects", value: "20+", description: "Core CS Courses" },
            { label: "Certifications", value: "5+", description: "Online & Offline" },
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
              <div className="bg-gradient-to-br from-slate-light to-white dark:from-slate-800 dark:to-slate-900 rounded-xl p-6 border border-border text-center hover:shadow-lg transition-all duration-300">
                <p className="text-3xl font-bold text-orange-accent mb-2">{item.value}</p>
                <p className="text-lg font-semibold text-slate-dark dark:text-white mb-1">
                  {item.label}
                </p>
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

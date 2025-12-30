import { useEffect, useRef, useState } from "react";
import { portfolioData } from "@/data/portfolio";

export default function About() {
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
      id="about"
      ref={ref}
      className="py-20 md:py-32 relative overflow-hidden"
    >
      {/* Background gradient with animation */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-light to-white dark:from-slate-900 dark:via-slate-800 dark:to-slate-900"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-green-primary/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-orange-accent/10 rounded-full blur-3xl -z-10 animate-pulse" style={{animationDelay: '2s'}}></div>

      <div className="container relative z-10">
        {/* Section Header with gradient */}
        <div className="max-w-2xl mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-slate-dark via-green-primary to-orange-accent dark:from-white dark:via-green-primary dark:to-orange-accent bg-clip-text text-transparent mb-4">
            About Me
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-green-primary via-orange-accent to-transparent rounded-full"></div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left - Text Content */}
          <div
            className={`transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="space-y-8">
              <p className="text-lg text-gray-text dark:text-gray-300 leading-relaxed">
                {portfolioData.summary}
              </p>

              {/* Key Points with modern styling */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Projects", value: "10+" },
                  { label: "Experience", value: "1+ Years" },
                  { label: "Skills", value: "20+" },
                  { label: "Languages", value: "7+" },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="modern-card p-6 group cursor-pointer"
                    style={{animationDelay: `${index * 100}ms`}}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-green-primary/0 to-orange-accent/0 group-hover:from-green-primary/5 group-hover:to-orange-accent/5 rounded-2xl transition-all duration-300"></div>
                    <p className="text-3xl font-bold bg-gradient-to-r from-green-primary to-orange-accent bg-clip-text text-transparent relative z-10">{item.value}</p>
                    <p className="text-sm text-gray-text dark:text-gray-400 mt-2 relative z-10">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right - Visual Element */}
          <div
            className={`transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-green-primary/20 to-orange-accent/10 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-tr from-orange-accent/20 to-green-primary/10 rounded-full blur-3xl"></div>

              {/* Main Card with glass morphism */}
              <div className="modern-card p-8 backdrop-blur-lg relative overflow-hidden group">
                {/* Animated gradient border on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-green-primary via-orange-accent to-green-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" style={{backgroundSize: '200% 200%', animation: 'gradientShift 3s ease infinite'}}></div>
                
                <div className="relative z-10 space-y-6">
                  {/* Education Highlight */}
                  <div className="pb-6 border-b border-border/50">
                    <h3 className="text-lg font-bold text-slate-dark dark:text-white mb-2 flex items-center gap-2">
                      <span className="text-2xl">🎓</span> Education
                    </h3>
                    <p className="text-slate-dark dark:text-white font-semibold">
                      B.S. in Computer Science
                    </p>
                    <p className="text-sm text-gray-text dark:text-gray-400 mt-1">
                      Green University of Bangladesh
                    </p>
                    {/* GPA badge removed per request */}
                  </div>

                  {/* Focus Areas */}
                  <div>
                    <h3 className="text-lg font-bold text-slate-dark dark:text-white mb-4 flex items-center gap-2">
                      <span className="text-2xl">🎯</span> Focus Areas
                    </h3>
                    <ul className="space-y-3">
                      {[
                        "Machine Learning & AI",
                        "Full-Stack Web Development",
                        "LLM-based Systems",
                        "Problem Solving",
                      ].map((item, index) => (
                        <li
                          key={index}
                          className="flex items-center gap-3 text-gray-text dark:text-gray-300 group/item cursor-pointer"
                        >
                          <span className="w-2.5 h-2.5 bg-gradient-to-r from-green-primary to-orange-accent rounded-full group-hover/item:scale-150 transition-transform"></span>
                          <span className="group-hover/item:translate-x-1 transition-transform">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

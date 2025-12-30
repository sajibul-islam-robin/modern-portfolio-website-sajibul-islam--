import { useEffect, useRef, useState } from "react";
import { 
  Brain, 
  Code2, 
  Database, 
  Languages, 
  Wrench, 
  Cloud, 
  Lightbulb 
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Skills() {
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
      id="skills"
      ref={ref}
      className="py-20 md:py-32 relative overflow-hidden"
    >
      {/* Modern background with gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-light via-white to-slate-light dark:from-slate-800 dark:via-slate-900 dark:to-slate-800"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-primary/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-orange-accent/10 rounded-full blur-3xl -z-10 animate-pulse" style={{animationDelay: '2s'}}></div>

      <div className="container relative z-10">
        {/* Section Header with gradient text */}
        <div className="max-w-2xl mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-slate-dark via-green-primary to-orange-accent dark:from-white dark:via-green-primary dark:to-orange-accent bg-clip-text text-transparent mb-4">
            Skills & Expertise
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-green-primary via-orange-accent to-transparent rounded-full"></div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {Object.entries(portfolioData.skills).map((category, categoryIndex) => {
            const categoryIcons: { [key: string]: React.ReactNode } = {
              "Machine Learning & AI": <Brain className="w-6 h-6 text-green-primary" />,
              "Frontend Development": <Code2 className="w-6 h-6 text-blue-500" />,
              "Backend & Database": <Database className="w-6 h-6 text-purple-500" />,
              "Languages & Tools": <Wrench className="w-6 h-6 text-orange-500" />,
              "Deployment & DevOps": <Cloud className="w-6 h-6 text-cyan-500" />,
              "Soft Skills": <Lightbulb className="w-6 h-6 text-yellow-500" />,
            };
            
            return (
            <div
              key={category[0]}
              className={`transition-all duration-1000 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${categoryIndex * 100}ms` }}
            >
              <div className="modern-card p-7 group cursor-pointer h-full flex flex-col">
                {/* Category Title with Icon */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-slate-light to-white dark:from-slate-700 dark:to-slate-800 group-hover:from-green-primary/20 group-hover:to-orange-accent/20 transition-all duration-300">
                    {categoryIcons[category[0]] || <Code2 className="w-6 h-6 text-green-primary" />}
                  </div>
                  <h3 className="text-xl font-bold text-slate-dark dark:text-white group-hover:text-green-primary transition-colors">
                    {category[0]}
                  </h3>
                </div>

                {/* Skills Tags with modern styling */}
                <div className="flex flex-wrap gap-3 flex-grow">
                  {category[1].map((skill, skillIndex) => (
                    <span
                      key={skill}
                      className="skill-badge"
                      style={{
                        animation: isVisible
                          ? `fadeIn 0.5s ease-out ${skillIndex * 50}ms both`
                          : "none",
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            );
          })}
        </div>

        {/* Proficiency Overview */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            
            
           
          ].map((item, index) => (
            <div
              key={item.title}
              className={`transition-all duration-1000 ${
                isVisible
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-95"
              }`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-border text-center hover:shadow-lg transition-all duration-300 group cursor-pointer">
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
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

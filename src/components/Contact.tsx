import { useEffect, useRef, useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { Mail, Linkedin, Github, MapPin, Phone } from "lucide-react";

export default function Contact() {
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
      id="contact"
      ref={ref}
      className="py-20 md:py-32 relative overflow-hidden"
    >
      {/* Modern gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-100 via-green-50 to-emerald-50 dark:from-emerald-950 dark:via-green-900 dark:to-emerald-950"></div>
      {/* Background accents */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-emerald-400/15 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-green-400/15 rounded-full blur-3xl -z-10 animate-pulse" style={{animationDelay: '2s'}}></div>

      <div className="container">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 relative z-10 ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-700 to-green-600 dark:from-emerald-300 dark:to-green-300 bg-clip-text text-transparent mb-4">
            Let's Work Together
          </h2>
          <p className="text-lg text-gray-text dark:text-gray-300 max-w-2xl mx-auto">
            I'm always interested in hearing about new projects and opportunities. Feel free to reach out!
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto relative z-10">
          {/* Left - Contact Info */}
          <div
            className={`transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="space-y-8">
              {/* Email */}
              <div className="flex gap-4 items-start group cursor-pointer">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-rose-300/40 to-orange-200/30 rounded-xl flex items-center justify-center group-hover:from-rose-400/60 group-hover:to-orange-300/50 transition-all duration-300 group-hover:scale-110">
                  <Mail className="text-emerald-600" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-dark dark:text-white mb-1">Email</h3>
                  <a
                    href={`mailto:${portfolioData.personal.email}`}
                    className="text-gray-text dark:text-gray-400 hover:text-orange-accent transition-colors"
                  >
                    {portfolioData.personal.email}
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4 items-start group cursor-pointer">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-emerald-300/40 to-green-200/30 rounded-xl flex items-center justify-center group-hover:from-emerald-400/60 group-hover:to-green-300/50 transition-all duration-300 group-hover:scale-110">
                  <Phone className="text-emerald-600" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-dark dark:text-white mb-1">Phone</h3>
                  <p className="text-gray-text dark:text-gray-400">Available on request</p>
                </div>
              </div>

              {/* Location */}
              <div className="flex gap-4 items-start group cursor-pointer">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-rose-300/40 to-orange-200/30 rounded-xl flex items-center justify-center group-hover:from-rose-400/60 group-hover:to-orange-300/50 transition-all duration-300 group-hover:scale-110">
                  <MapPin className="text-emerald-600" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-dark dark:text-white mb-1">Location</h3>
                  <p className="text-gray-text dark:text-gray-400">{portfolioData.personal.location}</p>
                </div>
              </div>

              {/* Social Links */}
              <div className="pt-4 border-t border-emerald-200/20 dark:border-emerald-800/30">
                <h3 className="text-lg font-semibold text-emerald-700 dark:text-emerald-200 mb-4">Connect With Me</h3>
                <div className="flex gap-4">
                  <a
                    href={portfolioData.personal.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-rose-200/30 hover:bg-rose-500 rounded-lg flex items-center justify-center text-rose-600 hover:text-white transition-all duration-300 group"
                  >
                    <Github size={24} />
                  </a>
                  <a
                    href={portfolioData.personal.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-emerald-200/30 hover:bg-emerald-500 rounded-lg flex items-center justify-center text-emerald-600 hover:text-white transition-all duration-300 group"
                  >
                    <Linkedin size={24} />
                  </a>
                  <a
                    href={`mailto:${portfolioData.personal.email}`}
                    className="w-12 h-12 bg-rose-200/30 hover:bg-rose-500 rounded-lg flex items-center justify-center text-rose-600 hover:text-white transition-all duration-300 group"
                  >
                    <Mail size={24} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right - CTA Card */}
          <div
            className={`transition-all duration-1000 delay-200 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-10"
            }`}
          >
            <div className="modern-card p-8">
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-emerald-700 dark:text-emerald-200 mb-2">Ready to collaborate?</h3>
                  <p className="text-slate-dark dark:text-gray-300">
                    I'm open to freelance projects, internships, and full-time opportunities. Let's discuss how I can help your team.
                  </p>
                </div>

                {/* Quick Links */}
                <div className="space-y-3">
                  <a
                    href={`mailto:${portfolioData.personal.email}`}
                    className="block w-full px-6 py-3 bg-gradient-to-r from-emerald-500 to-green-500 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300 text-center hover:from-emerald-600 hover:to-green-600"
                  >
                    Send Me an Email
                  </a>
                  <a
                    href={portfolioData.personal.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full px-6 py-3 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-200 font-semibold rounded-lg hover:bg-emerald-200 dark:hover:bg-emerald-900/50 transition-all duration-300 text-center border border-emerald-300 dark:border-emerald-700"
                  >
                    Connect on LinkedIn
                  </a>
                </div>

                {/* Response Time */}
                <div className="pt-4 border-t border-rose-200 dark:border-rose-800">
                  <p className="text-sm text-rose-700 dark:text-rose-300">
                    <span className="inline-block w-2 h-2 bg-rose-400 rounded-full mr-2"></span>
                      Typically responds within 24 hours
                  </p>
                </div>
                  <div className="pt-4 border-t border-emerald-200 dark:border-emerald-800">
                    <p className="text-sm text-emerald-700 dark:text-emerald-300">
                      <span className="inline-block w-2 h-2 bg-emerald-400 rounded-full mr-2"></span>
                      Typically responds within 24 hours
                    </p>
                  </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div
          className={`text-center mt-16 transition-all duration-1000 delay-300 ${
            isVisible
              ? "opacity-100 scale-100"
              : "opacity-0 scale-95"
          }`}
        >
          <p className="text-rose-700 dark:text-rose-200 mb-4">Or download my resume to learn more</p>
          <a
            href="/Sajibul_Islam_CV.pdf"
            download
             className="inline-block px-8 py-3 bg-emerald-500 text-white font-semibold rounded-lg hover:bg-emerald-600 transition-all duration-300"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}

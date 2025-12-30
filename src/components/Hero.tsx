import { ArrowRight, Download } from "lucide-react";
import { useEffect, useState } from "react";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentProfileImage, setCurrentProfileImage] = useState(0);

  const profileImages = [
    "/images/profile1.jpg",
    "/images/profile2.jpg",
    "/images/profile3.jpg",
  ];

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Auto-rotate profile images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProfileImage((prev) => (prev + 1) % profileImages.length);
    }, 4000); // Change image every 4 seconds

    return () => clearInterval(interval);
  }, [profileImages.length]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="min-h-screen flex items-center pt-20 pb-12 md:pb-20 relative overflow-hidden">
      {/* Advanced gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-light to-white dark:from-slate-900 dark:via-slate-800 dark:to-slate-900"></div>
      
      {/* Animated background elements */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-green-primary/8 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-orange-accent/8 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
      <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '4s'}}></div>

      <div className="container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div
            className={`transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="space-y-6">
              {/* Greeting Badge with animation */}
              <div className="inline-block animate-fade-in">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold backdrop-blur-sm" style={{ backgroundColor: 'var(--green-light)', color: 'var(--green-primary)' }}>
                  <span className="animate-pulse text-lg">👋</span> Welcome to my portfolio
                </span>
              </div>

              {/* Main Heading with gradient */}
              <div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                  <span className="text-slate-dark dark:text-white">Sajibul Islam </span>
                  <span className="gradient-text animate-pulse">Robin</span>
                </h1>
              </div>

              {/* Title with underline animation */}
              <div>
                <p className="text-xl md:text-2xl font-semibold bg-gradient-to-r from-green-primary via-slate-dark to-orange-accent dark:from-green-primary dark:via-white dark:to-orange-accent bg-clip-text text-transparent">
                  Computer Science Graduate | ML & Full-Stack Developer
                </p>
              </div>

              {/* Tagline */}
              <p className="text-lg text-gray-text dark:text-gray-400 leading-relaxed max-w-lg">
                Crafting intelligent solutions through code and innovation. Specializing in Machine Learning, Full-Stack Development, and AI Systems.
              </p>

              {/* CTA Buttons with enhanced styling */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <a
                  href="/Sajibul_Islam_CV.pdf"
                  download
                  className="btn-primary flex items-center justify-center gap-2 group text-base"
                >
                  <Download size={20} className="group-hover:animate-bounce" />
                  <span>Download Resume</span>
                </a>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="btn-secondary flex items-center justify-center gap-2 group text-base"
                >
                  <span>Get In Touch</span>
                  <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </div>

              {/* Social Links with hover effects */}
              <div className="flex gap-6 pt-8">
                <a
                  href="https://github.com/sajibul-islam-robin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 text-gray-text dark:text-gray-400 hover:text-green-primary transition-all duration-300 font-medium"
                >
                  <span className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-light dark:bg-slate-800 group-hover:bg-green-primary group-hover:text-white transition-all">→</span>
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/sajibul-islam-933436360/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 text-gray-text dark:text-gray-400 hover:text-green-primary transition-all duration-300 font-medium"
                >
                  <span className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-light dark:bg-slate-800 group-hover:bg-green-primary group-hover:text-white transition-all">in</span>
                  LinkedIn
                </a>
                <a
                  href="mailto:sajibulislampersonal@gmail.com"
                  className="group flex items-center gap-2 text-gray-text dark:text-gray-400 hover:text-green-primary transition-all duration-300 font-medium"
                >
                  <span className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-light dark:bg-slate-800 group-hover:bg-green-primary group-hover:text-white transition-all">@</span>
                  Email
                </a>
              </div>
            </div>
          </div>

          {/* Right Side - Illustration/Image */}
          <div
            className={`hidden md:flex justify-center transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <div className="relative w-full max-w-sm">
              {/* Animated decorative circles */}
              <div className="absolute -inset-4 bg-gradient-to-br from-green-primary/20 via-orange-accent/10 to-blue-500/10 rounded-3xl blur-3xl"></div>
              <div className="absolute -inset-4 bg-gradient-to-tr from-orange-accent/20 via-green-primary/10 to-purple-500/10 rounded-3xl blur-3xl opacity-50 animate-pulse"></div>

              {/* Profile Image Slideshow with glass effect */}
              <div className="relative modern-card p-1 shadow-2xl overflow-hidden group">
                {/* Gradient border animation */}
                <div className="absolute inset-0 bg-gradient-to-r from-green-primary via-orange-accent to-green-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-spin-slow"></div>
                
                <div className="relative bg-white dark:bg-slate-900 rounded-2xl p-8 overflow-hidden">
                  <div className="aspect-square rounded-xl overflow-hidden relative bg-gradient-to-br from-slate-light to-white dark:from-slate-800 dark:to-slate-900">
                    {profileImages.map((image, index) => (
                      <img
                        key={index}
                        src={image}
                        alt={`Profile ${index + 1}`}
                        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                          currentProfileImage === index ? "opacity-100" : "opacity-0"
                        }`}
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    ))}
                    {/* Image Indicators */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                      {profileImages.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentProfileImage(index)}
                          className={`rounded-full transition-all duration-300 hover:scale-150 ${
                            currentProfileImage === index ? "w-6 h-2.5 bg-green-primary" : "w-2 h-2 bg-white/60 hover:bg-white"
                          }`}
                          aria-label={`Go to profile image ${index + 1}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator with animation */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <p className="text-sm text-gray-text dark:text-gray-400 font-medium">Scroll to explore</p>
          <svg
            className="w-6 h-6 text-green-primary animate-bounce"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}

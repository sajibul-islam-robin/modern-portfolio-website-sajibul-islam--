import { Github, Linkedin, Mail, Heart } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-tr from-amber-900 to-amber-950 text-amber-50">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-2xl font-bold text-amber-100">SIR</h3>
            <p className="text-amber-100 text-sm mt-2">Computer Science Graduate specializing in ML and Full-Stack Development</p>
            <div className="flex items-center gap-3 mt-4">
              <a href={portfolioData.personal.github} target="_blank" rel="noreferrer" className="w-10 h-10 flex items-center justify-center rounded-xl bg-amber-700/30 hover:bg-amber-600/50 transition-all text-amber-100">
                <Github size={18} />
              </a>
              <a href={portfolioData.personal.linkedin} target="_blank" rel="noreferrer" className="w-10 h-10 flex items-center justify-center rounded-xl bg-amber-700/30 hover:bg-amber-600/50 transition-all text-amber-100">
                <Linkedin size={18} />
              </a>
              <a href={`mailto:${portfolioData.personal.email}`} className="w-10 h-10 flex items-center justify-center rounded-xl bg-amber-700/30 hover:bg-amber-600/50 transition-all text-amber-100">
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-amber-50">Navigation</h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: "About", id: "about" },
                { label: "Skills", id: "skills" },
                { label: "Projects", id: "projects" },
                { label: "Contact", id: "contact" },
              ].map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="text-amber-100 hover:text-amber-50 transition-colors">{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-amber-50">Resources</h4>
            <ul className="space-y-2 text-sm">
              {portfolioData.references.map((ref) => (
                <li key={ref.name}>
                  <a href={ref.link} target="_blank" rel="noopener noreferrer" className="text-amber-100 hover:text-amber-50 transition-colors">{ref.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-amber-50">Connect</h4>
            <p className="text-sm text-amber-100">Feel free to reach out on social platforms or email.</p>
            <div className="mt-4 flex gap-3">
              <a href={portfolioData.personal.github} target="_blank" rel="noreferrer" className="btn-secondary">GitHub</a>
              <a href={portfolioData.personal.linkedin} target="_blank" rel="noreferrer" className="btn-secondary">LinkedIn</a>
            </div>
          </div>
        </div>

        <div className="border-t border-amber-700/30 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-amber-100">
            <p>© {currentYear} Sajibul Islam Robin. All rights reserved.</p>
            <div className="flex items-center gap-2">Made with <Heart size={16} className="text-amber-400" /> by Sajibul</div>
          </div>
        </div>
      </div>
    </footer>
  );
}

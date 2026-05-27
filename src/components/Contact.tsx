import { Mail, Github, Twitter, Linkedin } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const socialLinks = [
  { icon: Github, href: 'https://github.com', label: 'GitHub' },
  { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
];

export function Contact() {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <section id="contact" className="py-24 md:py-32 relative">
      <div className="max-w-content mx-auto px-6">
        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''}`}
        >
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-accent text-sm font-medium tracking-widest uppercase">
              Get In Touch
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-semibold mt-3 mb-4">
              联系我
            </h2>
            <p className="text-paper-200/60">
              有合作意向或想要交流？欢迎通过以下方式与我取得联系。
            </p>
          </div>

          <div className="flex flex-col items-center gap-8">
            <a
              href="mailto:hello@example.com"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-accent text-ink-950 font-medium rounded-2xl hover:bg-accent/90 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/20"
            >
              <Mail size={18} />
              <span>hello@example.com</span>
            </a>

            <div className="flex items-center gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-12 h-12 rounded-full border border-paper-100/10 flex items-center justify-center text-paper-200/70 hover:border-accent/50 hover:text-accent hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-24 pt-8 border-t border-paper-100/5">
        <div className="max-w-content mx-auto px-6 text-center">
          <p className="text-sm text-paper-200/40">
            © {new Date().getFullYear()} 陈子墨 · 用 ❤️ 与 React 构建
          </p>
        </div>
      </footer>
    </section>
  );
}

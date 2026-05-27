import { Github, ExternalLink } from 'lucide-react';
import { projects } from '../data/projects';
import { useReveal } from '../hooks/useReveal';

export function Projects() {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <section id="projects" className="py-24 md:py-32 relative bg-ink-900/50">
      <div className="max-w-content mx-auto px-6">
        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''}`}
        >
          <div className="text-center mb-16">
            <span className="text-accent text-sm font-medium tracking-widest uppercase">
              Selected Work
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-semibold mt-3 mb-4">
              项目经历
            </h2>
            <p className="text-paper-200/60 max-w-xl mx-auto">
              精选了一些近期的项目作品，涵盖工具、平台、创意实验等不同方向。
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <article
                key={project.title}
                className="group card-glass rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-accent/10 flex flex-col"
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <div className="relative aspect-video overflow-hidden bg-ink-800">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-serif text-xl font-semibold mb-2 group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-paper-200/60 mb-4 flex-1">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-1 rounded-full bg-ink-800 text-paper-200/70 border border-paper-100/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 pt-4 border-t border-paper-100/5">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-paper-200/70 hover:text-accent transition-colors"
                    >
                      <Github size={16} />
                      <span>源代码</span>
                    </a>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-paper-200/70 hover:text-accent transition-colors ml-auto"
                      >
                        <span>在线预览</span>
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

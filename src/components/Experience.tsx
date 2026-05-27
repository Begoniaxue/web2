import { MapPin, CheckCircle2 } from 'lucide-react';
import { experiences } from '../data/experience';
import { useReveal } from '../hooks/useReveal';

export function Experience() {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <section id="experience" className="py-24 md:py-32 relative bg-ink-900/50">
      <div className="max-w-content mx-auto px-6">
        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''}`}
        >
          <div className="text-center mb-16">
            <span className="text-accent text-sm font-medium tracking-widest uppercase">
              Career Path
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-semibold mt-3 mb-4">
              工作经历
            </h2>
            <p className="text-paper-200/60 max-w-xl mx-auto">
              多年的一线开发经验，从实习生成长为能够独当一面的技术负责人。
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent/40 via-paper-100/10 to-transparent" />

            <div className="space-y-12">
              {experiences.map((exp, index) => {
                const Icon = exp.icon;
                const isLeft = index % 2 === 0;

                return (
                  <div
                    key={exp.id}
                    className={`relative flex flex-col md:flex-row gap-8 ${
                      isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-ink-900 border-2 border-accent/30 flex items-center justify-center text-accent z-10">
                      <Icon size={20} />
                    </div>

                    <div
                      className={`md:w-1/2 pl-20 md:pl-0 ${
                        isLeft ? 'md:pr-12 md:text-right' : 'md:pl-12'
                      }`}
                    >
                      <div className="card-glass rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-accent/5">
                        <div
                          className={`flex flex-wrap items-center gap-2 mb-2 ${
                            isLeft ? 'md:justify-end' : ''
                          }`}
                        >
                          <span className="text-sm text-accent font-mono">
                            {exp.period}
                          </span>
                          <span className="text-paper-200/30">·</span>
                          <span className="text-xs text-paper-200/50 flex items-center gap-1">
                            <MapPin size={12} />
                            {exp.location}
                          </span>
                        </div>

                        <h3 className="font-serif text-xl font-semibold mb-1">
                          {exp.position}
                        </h3>
                        <p className="text-paper-200/70 mb-3">{exp.company}</p>
                        <p className="text-sm text-paper-200/60 mb-4">
                          {exp.description}
                        </p>

                        <ul
                          className={`space-y-2 mb-4 ${
                            isLeft ? 'md:items-end md:flex md:flex-col' : ''
                          }`}
                        >
                          {exp.highlights.map((highlight, i) => (
                            <li
                              key={i}
                              className="text-sm text-paper-200/60 flex items-start gap-2"
                            >
                              <CheckCircle2
                                size={14}
                                className="text-accent/70 mt-0.5 flex-shrink-0"
                              />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>

                        <div
                          className={`flex flex-wrap gap-2 ${
                            isLeft ? 'md:justify-end' : ''
                          }`}
                        >
                          {exp.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-xs px-2.5 py-1 rounded-full bg-ink-800 text-paper-200/70 border border-paper-100/5"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="hidden md:block md:w-1/2" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

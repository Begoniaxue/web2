import { Award, CheckCircle2 } from 'lucide-react';
import { educations } from '../data/education';
import { useReveal } from '../hooks/useReveal';

export function Education() {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <section id="education" className="py-24 md:py-32 relative">
      <div className="max-w-content mx-auto px-6">
        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''}`}
        >
          <div className="text-center mb-16">
            <span className="text-accent text-sm font-medium tracking-widest uppercase">
              Academic Background
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-semibold mt-3 mb-4">
              教育背景
            </h2>
            <p className="text-paper-200/60 max-w-xl mx-auto">
              扎实的学术基础与丰富的校园实践，为职业发展奠定了坚实的基石。
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent/40 via-paper-100/10 to-transparent" />

            <div className="space-y-12">
              {educations.map((edu, index) => {
                const Icon = edu.icon;
                const isLeft = index % 2 === 0;

                return (
                  <div
                    key={edu.id}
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
                            {edu.period}
                          </span>
                        </div>

                        <h3 className="font-serif text-xl font-semibold mb-1">
                          {edu.school}
                        </h3>
                        <p className="text-paper-200/70 mb-1">
                          {edu.degree} · {edu.major}
                        </p>
                        <p className="text-sm text-paper-200/60 mb-4">
                          {edu.description}
                        </p>

                        <ul
                          className={`space-y-2 ${
                            isLeft ? 'md:items-end md:flex md:flex-col' : ''
                          }`}
                        >
                          {edu.achievements.map((achievement, i) => (
                            <li
                              key={i}
                              className="text-sm text-paper-200/60 flex items-start gap-2"
                            >
                              <CheckCircle2
                                size={14}
                                className="text-accent/70 mt-0.5 flex-shrink-0"
                              />
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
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

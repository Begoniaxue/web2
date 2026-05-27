import { skills } from '../data/skills';
import { useReveal } from '../hooks/useReveal';

export function Skills() {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <section id="skills" className="py-24 md:py-32 relative">
      <div className="max-w-content mx-auto px-6">
        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''}`}
        >
          <div className="text-center mb-16">
            <span className="text-accent text-sm font-medium tracking-widest uppercase">
              Skill Stack
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-semibold mt-3 mb-4">
              技能栈
            </h2>
            <p className="text-paper-200/60 max-w-xl mx-auto">
              多年的开发经验让我在前端技术栈上建立了扎实的基础，并持续关注前沿技术的发展。
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <div
                  key={skill.name}
                  className="card-glass rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-accent/5"
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                      <Icon size={22} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-medium text-paper-100">{skill.name}</h3>
                        <span className="text-sm text-accent font-mono">
                          {skill.level}%
                        </span>
                      </div>
                      <p className="text-sm text-paper-200/60 mb-4">
                        {skill.description}
                      </p>
                      <div className="h-1.5 bg-ink-800 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full progress-shimmer transition-all duration-1000 ease-out"
                          style={{
                            width: isVisible ? `${skill.level}%` : '0%',
                            transitionDelay: `${200 + index * 100}ms`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

import { ArrowDown } from 'lucide-react';

export function Hero() {
  const handleScrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950 via-ink-950 to-ink-900" />
      <div className="absolute top-1/3 -left-32 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-content mx-auto px-6 text-center">
        <div className="mb-8 opacity-0 animate-fadeUp">
          <div className="w-28 h-28 md:w-36 md:h-36 mx-auto rounded-full overflow-hidden border-2 border-accent/30 p-1">
            <img
              src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20portrait%20of%20a%20young%20asian%20man%20developer%20soft%20lighting%20minimal%20background&image_size=square_hd"
              alt="头像"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        </div>

        <h1
          className="font-serif text-4xl md:text-6xl lg:text-7xl font-semibold mb-6 tracking-tight opacity-0 animate-fadeUp"
          style={{ animationDelay: '0.1s' }}
        >
          你好，我是 <span className="gradient-text">陈子墨</span>
        </h1>

        <p
          className="text-lg md:text-xl text-paper-200/70 max-w-2xl mx-auto mb-10 font-light opacity-0 animate-fadeUp"
          style={{ animationDelay: '0.2s' }}
        >
          一名专注于前端体验的全栈工程师，热爱将复杂的技术问题转化为简洁优雅的用户界面。
        </p>

        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fadeUp"
          style={{ animationDelay: '0.3s' }}
        >
          <button
            onClick={handleScrollToProjects}
            className="group px-8 py-3.5 bg-accent text-ink-950 font-medium rounded-2xl hover:bg-accent/90 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/20 flex items-center gap-2"
          >
            查看作品
            <ArrowDown size={16} className="transition-transform group-hover:translate-y-0.5" />
          </button>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-8 py-3.5 border border-paper-100/20 text-paper-100 rounded-2xl hover:border-accent/50 hover:text-accent transition-all duration-300 hover:-translate-y-0.5"
          >
            联系我
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 animate-fadeUp" style={{ animationDelay: '0.5s' }}>
        <div className="w-6 h-10 border-2 border-paper-100/30 rounded-full flex justify-center">
          <div className="w-1.5 h-1.5 bg-paper-100/50 rounded-full mt-2 animate-bounce" />
        </div>
      </div>
    </section>
  );
}

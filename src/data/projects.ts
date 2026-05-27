export interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  github: string;
  demo?: string;
}

export const projects: Project[] = [
  {
    title: 'Nebula Dashboard',
    description: '面向开发者的实时数据监控平台，支持自定义图表与告警规则。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dark%20minimal%20dashboard%20ui%20with%20charts%20and%20data%20visualization&image_size=landscape_16_9',
    tags: ['React', 'TypeScript', 'D3.js', 'WebSocket'],
    github: 'https://github.com',
    demo: 'https://example.com',
  },
  {
    title: 'Echo Journal',
    description: '极简日记应用，支持 Markdown、标签分类与云端同步。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimal%20note%20taking%20app%20interface%20dark%20theme&image_size=landscape_16_9',
    tags: ['Next.js', 'Prisma', 'PostgreSQL'],
    github: 'https://github.com',
  },
  {
    title: 'Palette Studio',
    description: 'AI 驱动的配色工具，从图像提取色板并生成可访问的设计系统。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=color%20palette%20design%20tool%20interface%20dark%20aesthetic&image_size=landscape_16_9',
    tags: ['React', 'OpenAI API', 'Tailwind'],
    github: 'https://github.com',
    demo: 'https://example.com',
  },
  {
    title: 'Orbit Commerce',
    description: '现代电商模板，内置购物车、支付与订单管理全流程。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20ecommerce%20store%20interface%20dark%20theme%20minimal&image_size=landscape_16_9',
    tags: ['Next.js', 'Stripe', 'Shadcn UI'],
    github: 'https://github.com',
  },
  {
    title: 'Kinetic Typography',
    description: '动态文字生成器，可导出 SVG / GIF / WebM 等多种格式。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=kinetic%20typography%20animation%20tool%20dark%20ui&image_size=landscape_16_9',
    tags: ['Canvas API', 'GSAP', 'WebAssembly'],
    github: 'https://github.com',
  },
  {
    title: 'Lumen Reader',
    description: '专注阅读的 RSS 阅读器，支持离线缓存与跨设备同步。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimal%20rss%20reader%20app%20dark%20interface&image_size=landscape_16_9',
    tags: ['React Native', 'SQLite', 'Redux'],
    github: 'https://github.com',
  },
];

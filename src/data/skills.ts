import type { LucideIcon } from 'lucide-react';
import {
  Code2,
  Palette,
  Layout,
  Database,
  Server,
  Smartphone,
} from 'lucide-react';

export interface Skill {
  name: string;
  level: number;
  icon: LucideIcon;
  description: string;
}

export const skills: Skill[] = [
  {
    name: 'React / Next.js',
    level: 92,
    icon: Code2,
    description: '组件化开发、服务端渲染、状态管理',
  },
  {
    name: 'TypeScript',
    level: 88,
    icon: Code2,
    description: '类型安全、泛型编程、工程化实践',
  },
  {
    name: 'CSS / Tailwind',
    level: 90,
    icon: Palette,
    description: '响应式设计、动画、设计系统',
  },
  {
    name: 'UI/UX Design',
    level: 78,
    icon: Layout,
    description: '原型设计、交互设计、用户研究',
  },
  {
    name: 'Node.js',
    level: 75,
    icon: Server,
    description: 'API 开发、中间件、性能调优',
  },
  {
    name: '移动端适配',
    level: 85,
    icon: Smartphone,
    description: 'H5、混合开发、触摸交互',
  },
];

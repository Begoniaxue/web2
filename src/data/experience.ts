import type { LucideIcon } from 'lucide-react';
import { Briefcase, MapPin } from 'lucide-react';

export interface Experience {
  id: string;
  company: string;
  position: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
  tags: string[];
  icon: LucideIcon;
}

export const experiences: Experience[] = [
  {
    id: 'exp-1',
    company: '星河科技',
    position: '高级前端工程师',
    period: '2023.06 - 至今',
    location: '上海',
    description:
      '负责公司核心 SaaS 产品的前端架构设计与性能优化，带领 5 人前端团队完成多个关键项目交付。',
    highlights: [
      '主导微前端架构升级，将首屏加载时间缩短 45%',
      '建立企业级组件库，覆盖 80% 业务场景，开发效率提升 30%',
      '推动前端工程化体系建设，CI/CD 流程自动化覆盖率达 95%',
    ],
    tags: ['React', 'TypeScript', '微前端', '性能优化'],
    icon: Briefcase,
  },
  {
    id: 'exp-2',
    company: '云帆互联',
    position: '前端开发工程师',
    period: '2021.03 - 2023.05',
    location: '杭州',
    description:
      '参与电商平台的前端开发工作，负责商品详情、购物车、订单等核心交易链路。',
    highlights: [
      '独立完成商品 SKU 选择器组件重构，转化率提升 8%',
      '接入 PWA 能力，弱网环境下单成功率提升 15%',
      '参与 Node.js BFF 层开发，承担订单查询接口开发',
    ],
    tags: ['Vue', 'Next.js', 'PWA', 'Node.js'],
    icon: Briefcase,
  },
  {
    id: 'exp-3',
    company: '智启工作室',
    position: '前端开发实习生',
    period: '2020.07 - 2021.02',
    location: '北京',
    description:
      '参与多个企业官网与活动 H5 页面开发，负责页面实现与交互效果。',
    highlights: [
      '完成 10+ 营销活动页面开发，部分活动 PV 超 500 万',
      '搭建团队内部前端脚手架，减少新项目初始化时间 60%',
    ],
    tags: ['JavaScript', 'CSS', 'Webpack', 'H5'],
    icon: Briefcase,
  },
];

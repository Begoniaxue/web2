import type { LucideIcon } from 'lucide-react';
import { GraduationCap, Award, BookOpen } from 'lucide-react';

export interface Education {
  id: string;
  school: string;
  degree: string;
  major: string;
  period: string;
  description: string;
  achievements: string[];
  icon: LucideIcon;
}

export const educations: Education[] = [
  {
    id: 'edu-1',
    school: '浙江大学',
    degree: '硕士',
    major: '计算机科学与技术',
    period: '2018.09 - 2021.06',
    description:
      '研究方向为人机交互与前端工程化，参与多项国家级科研项目。',
    achievements: [
      '国家奖学金 (Top 2%)',
      'CHI 2021 学生论文竞赛 Honorable Mention',
      '校优秀毕业生',
    ],
    icon: GraduationCap,
  },
  {
    id: 'edu-2',
    school: '武汉大学',
    degree: '学士',
    major: '软件工程',
    period: '2014.09 - 2018.06',
    description: '系统学习计算机基础知识，参与多项开源项目与校内技术社团。',
    achievements: [
      '连续 3 年学业一等奖学金',
      'ACM 区域赛铜奖',
      '开源社核心成员，贡献 5+ 开源项目',
    ],
    icon: BookOpen,
  },
];

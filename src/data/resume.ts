/**
 * 简历数据：更新简历只需要改这一个文件。
 * 把下面的示例内容替换成你自己的信息即可。
 */

export interface Project {
  name: string;
  description: string;
  tags: string[];
  link?: string; // 线上地址
  repo?: string; // 仓库地址
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  points: string[];
}

export interface Education {
  school: string;
  degree: string;
  period: string;
}

export const resume = {
  name: "你的名字",
  title: "软件工程师 / Software Engineer",
  tagline: "一句话介绍自己：专注于什么领域，擅长什么，正在寻找什么机会。",
  location: "中国 · 上海",
  availability: "正在接受新的工作机会",
  email: "you@example.com",
  github: "https://github.com/your-username",
  blog: "", // 可选，留空则不显示

  skills: [
    { group: "语言", items: ["TypeScript", "JavaScript", "Python", "Go"] },
    { group: "前端", items: ["React", "Vue", "Astro", "Tailwind CSS"] },
    { group: "后端", items: ["Node.js", "PostgreSQL", "Redis", "Docker"] },
    { group: "其他", items: ["Git", "CI/CD", "Linux"] },
  ],

  projects: [
    {
      name: "项目一",
      description:
        "一句话说明这个项目解决了什么问题、用了什么技术、效果如何（尽量量化，如用户数、性能提升）。",
      tags: ["TypeScript", "React", "Node.js"],
      link: "https://example.com",
      repo: "https://github.com/your-username/project-one",
    },
    {
      name: "项目二",
      description: "第二个项目的介绍，突出你的核心贡献和技术亮点。",
      tags: ["Python", "FastAPI"],
      repo: "https://github.com/your-username/project-two",
    },
    {
      name: "项目三",
      description: "第三个项目的介绍。",
      tags: ["Go", "Docker"],
      repo: "https://github.com/your-username/project-three",
    },
  ] as Project[],

  experience: [
    {
      company: "某科技公司",
      role: "高级软件工程师",
      period: "2022.07 - 至今",
      points: [
        "负责核心业务系统的设计与开发，支撑日均千万级请求；",
        "主导性能优化，接口平均耗时降低 40%；",
        "带 3 人小组，建立代码评审与 CI/CD 流程。",
      ],
    },
    {
      company: "某互联网公司",
      role: "软件工程师",
      period: "2020.07 - 2022.06",
      points: ["参与前后端功能开发，独立完成多个核心模块。"],
    },
  ] as Experience[],

  education: [
    {
      school: "某大学",
      degree: "计算机科学与技术 · 本科",
      period: "2016.09 - 2020.06",
    },
  ] as Education[],
};

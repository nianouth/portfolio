/**
 * 简历数据：更新简历只需要改这一个文件。
 * 所有页面内容（个人信息、技能、项目、工作经历、教育经历）都从这份数据渲染。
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

export interface SkillGroup {
  group: string;
  items: string[];
}

export const resume = {
  name: "张俭龙",
  title: "前端开发工程师",
  tagline:
    "8 年前端开发经验，具备从 0 到 1 独立搭建和部署项目的全流程能力。先后在创业公司与大型企业（vivo）担任前端开发，主导过 BI 数据平台、全球营销系统、新零售等多个核心业务系统，曾带领 3-5 人前端团队。",
  location: "中国 · 重庆",
  availability: "正在寻找新的工作机会",
  email: "vaelideai@163.com",
  github: "https://github.com/nianouth",
  blog: "", // 可选，留空则不显示

  skills: [
    {
      group: "前端框架",
      items: ["Vue 2 / Vue 3", "Pinia", "Vuex", "微信小程序", "快应用", "公众号开发"],
    },
    {
      group: "语言与样式",
      items: ["TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
    },
    {
      group: "UI 与可视化",
      items: ["Element UI", "Vant UI", "ECharts", "vxe-table", "it-vui（二次封装）"],
    },
    {
      group: "工程化",
      items: ["Webpack", "Vite", "NGINX", "Node.js", "Git"],
    },
    {
      group: "综合能力",
      items: ["团队管理（3-5 人）", "技术选型", "服务器运维", "国际化开发"],
    },
  ] as SkillGroup[],

  projects: [
    {
      name: "v-work 全球营销系统",
      description:
        "vivo 全球营销业务中台，涵盖客户、门店、分销、人力、智能终端、零售等多个子模块。独立负责分销、人力、智能终端、零售等模块的前端开发，从第一版到第四版全程参与，“预售”模块独立交付。",
      tags: ["Vue 2 / Vue 3", "Webpack", "Vite", "it-vui"],
    },
    {
      name: "BI 数据分析平台",
      description:
        "包含 PC 报表端和 H5 多维度数据展示端，服务于 vivo 内部业务决策。封装通用 BI 组件库，大屏项目获年度业绩汇报表彰（团队获设计与开发双奖励）；自定义地图渲染方案被团队采纳为标准方案。",
      tags: ["Element UI", "Vant UI", "ECharts"],
    },
    {
      name: "新零售系统（技术升级）",
      description:
        "vivo 国内零售商门店系统（H5 端）的整体技术升级与搬迁。主导 Vue2 → Vue3、Webpack → Vite 迁移，独立负责会员模块和订单管理模块，项目如期转测。",
      tags: ["Vue 3", "Vite", "Pinia", "Tailwind CSS"],
    },
    {
      name: "佰米优选小程序",
      description:
        "在线社区团购小程序，服务重庆地区用户。独立完成小程序搭建、开发与维护，登顶阿拉丁小程序排行榜榜首，日均 UV 1000+，客诉率低。",
      tags: ["微信小程序", "原生开发"],
    },
  ] as Project[],

  experience: [
    {
      company: "vivo 软件技术有限公司",
      role: "前端开发工程师",
      period: "2019.10 - 至今",
      points: [
        "先后参与大数据中心 BI 平台、v-work 全球营销系统、新零售等核心业务系统的前端开发（Vue2/Vue3 + Webpack/Vite）；",
        "主导 BI 数据分析平台前端开发，封装通用组件库，数据大屏项目获年度业绩汇报表彰，团队获开发与设计双奖励；",
        "独立完成 v-work 系统“预售”“零售商确认成交价”等核心模块，从第一版迭代至第四版，代码质量高、bug 率低；",
        "主导新零售项目技术升级：Vue2 → Vue3、Webpack → Vite，页面加载性能显著提升；",
        "负责海外 VRS 系统（印度、欧盟、中东市场）前端开发 80% 工作量，优化冗余代码降低耦合度，提升打包效率。",
      ],
    },
    {
      company: "深圳麦克斯韦数据科技有限公司",
      role: "前端开发工程师 / 前端组长",
      period: "2017.07 - 2019.10",
      points: [
        "创业公司，团队从 9 人成长至 200 人，担任前端组长，管理 5 名前端开发；",
        "主导公司所有小程序开发，核心产品“佰米优选”登顶阿拉丁小程序榜单榜首，日均 UV 1000+；",
        "负责技术选型、服务器运维、开发任务分配与代码优化方案制定。",
      ],
    },
  ] as Experience[],

  education: [
    {
      school: "怀化学院",
      degree: "计算机软件工程 · 本科（计算机设计大赛全国三等奖、ACM 基地成员）",
      period: "2013 - 2017",
    },
  ] as Education[],
};

import { defineConfig } from "vitepress";

// https://vitepress.dev/reference/site-config
export default defineConfig({
  base: "/blog/", // 部署到github时需要设置
  title: "前端博客",
  description: "",
  srcDir: "src/post",
  themeConfig: {
    outline: "deep",
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: "面试", link: "/项目介绍" },
      { text: "源码", link: "/vue3源码熟读" },
      { text: "学习笔记", link: "/模块系统" },
      { text: "开源", link: "/预渲染插件" },
      { text: "生活知识", link: "/租房" },
    ],

    sidebar: [
      {
        text: "面试",
        items: [
          { text: "项目介绍", link: "/项目介绍" },
          { text: "CSS", link: "/CSS" },
          { text: "DOM+JS", link: "/DOM+JS" },
          { text: "HR面以及待遇问题", link: "/HR面以及待遇问题" },
          { text: "agent-part1", link:"ai-part1"},
          { text: "2027_转行规划", link: "2027_转行规划.md"}
        ],
      },
      {
        text: "源码",
        items: [
          { text: "vue3源码熟读", link: "/vue3源码熟读" },
          { text: "rollup源码解析", link: "/rollup源码解析" },
          { text: "element-plus源码解析", link: "/element-plus源码解析" },
          { text: "vue-router源码解析", link: "/vue-router源码解析" },
          { text: "微前端", link: "/微前端" },
          {
            text: "react原理",
            link: "/react原理",
          },
        ],
      },
      {
        text: "学习笔记",
        items: [
          { text: "模块系统", link: "/模块系统" },
          { text: "vue3项目实践", link: "/vue3项目实践" },
          { text: "tsdown", link: "/tsdown" },
          { text: "react", link: "/react" },
          { text: "typescript", link: "/typescript" },
          { text: "ast", link: "/ast" },
          { text: "magic-string", link: "/magic-string" },
          { text: "原子化CSS", link: "/原子化CSS" },
          { text: "shadcn组件库", link: "/shadcn组件库" },
          { text: "tanstack-query", link: "/tanstack-query" },
          { text: "tanstack-router", link: "/tanstack-router" },
          { text: "tanstack-table", link: "/tanstack-table" },
          { text: "算法", link: "/算法" },
          { text: "gsap", link: "/gsap" },
          { text: "JSONSchema", link: "/JSON-schema" },
          { text: "nest", link: "/nest" },
          { text: "pnpm", link: "/pnpm" },
          { text: "rxjs", link: "/rxjs" },
          { text: "sass", link: "/sass" },
          { text: "tsup", link: "/tsup" },
          { text: "Rollup", link: "/Rollup" },
          { text: "vitepress", link: "/vitepress" },
          { text: "vite模块联邦", link: "/vite模块联邦" },
          { text: "python", link: "/python" },
          { text: "motion", link: "/motion" },
          {
            text: "正则表达式",
            link: "/正则表达式",
          },
          {
            text: "django",
            link: "/django",
          },
          {
            text: "immer",
            link: "/immer",
          },
          {
            text: "numpy+pandas",
            link: "/numpy+pandas",
          },
          {
            text:"zustand",
            link:"/zustand",
          },
            {
            text: "rspack",
            link: "/rspack",
          },
          {
            text: "spider",
            link: "/spider",
          },
          {
            text:"typeorm",
            link:"/typeorm",
          }
        ],
      },
      {
        text: "开源",
        items: [
          {
            text:"AuthorClaw",
            link:"/AuthorClaw",
          },
          { text: "预渲染插件", link: "/预渲染插件" },
          { text: "性能指标可视化插件", link: "/性能指标可视化插件" },
          { text: "组件库", link: "/组件库" },
          { text: "nest脚手架", link: "/nest脚手架" },
          {
            text:"z_bot",
            link:"/z_bot",
          },
          {
            text:"布林线",
            link:"/布林线"
          }
        ],
      },
      {
        text: "生活知识",
        items: [
          { text: "租房", link: "/租房" },
          { text: "菜谱", link: "/菜谱" },
          { text: "舟山攻略", link: "/舟山攻略" },
        ],
      },
    ],

    socialLinks: [{ icon: "github", link: "https://github.com/zjjaxx/blog" }],
  },
});

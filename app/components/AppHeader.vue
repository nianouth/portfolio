<script setup lang="ts">
import { resume } from "~/data/resume";

const nav = [
  { href: "#about", id: "about", label: "关于" },
  { href: "#skills", id: "skills", label: "技能" },
  { href: "#projects", id: "projects", label: "项目" },
  { href: "#experience", id: "experience", label: "经历" },
  { href: "#contact", id: "contact", label: "联系" },
];

const activeId = useScrollSpy(nav.map((item) => item.id));
const { toggle } = useCommandPalette();
</script>

<template>
  <header class="sticky top-0 z-20 border-b border-white/5 bg-[#0a0a0a]/80 backdrop-blur-md">
    <nav class="mx-auto flex max-w-2xl items-center justify-between px-6 py-4">
      <a href="#top" class="text-sm font-semibold tracking-tight text-white">
        {{ resume.name }}
      </a>
      <div class="flex items-center gap-4">
        <ul class="hidden gap-6 text-[13px] sm:flex">
          <li v-for="item in nav" :key="item.id">
            <a
              :href="item.href"
              class="transition-colors duration-150"
              :class="activeId === item.id ? 'text-white' : 'text-neutral-500 hover:text-white'"
            >
              {{ item.label }}
            </a>
          </li>
        </ul>
        <button
          type="button"
          aria-label="打开命令面板"
          class="flex items-center gap-1 rounded-md border border-white/10 px-2 py-1 font-mono text-[11px] text-neutral-500 transition-[border-color,color] duration-150 hover:border-white/25 hover:text-neutral-300"
          @click="toggle"
        >
          <span aria-hidden="true">⌘</span>
          <span>K</span>
        </button>
      </div>
    </nav>
    <ScrollProgress />
  </header>
</template>

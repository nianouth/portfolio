<script setup lang="ts">
import { resume } from "~/data/resume";

const year = new Date().getFullYear();
</script>

<template>
  <footer
    class="mt-4 border-t border-white/5 py-10 text-center font-mono text-xs text-neutral-600"
  >
    <p>© {{ year }} {{ resume.name }} · Built with Nuxt · Hosted on GitHub Pages</p>
    <p class="mt-2 text-neutral-700">
      按
      <kbd class="rounded border border-white/10 px-1.5 py-0.5 text-[10px]">⌘K</kbd>
      打开命令面板
    </p>
  </footer>
</template>

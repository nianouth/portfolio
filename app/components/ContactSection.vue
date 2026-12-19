<script setup lang="ts">
import { resume } from "~/data/resume";

const copied = ref(false);
let timer: ReturnType<typeof setTimeout> | undefined;

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(resume.email);
    copied.value = true;
    clearTimeout(timer);
    timer = setTimeout(() => {
      copied.value = false;
    }, 2000);
  } catch {
    // 剪贴板不可用时静默失败，主联系方式仍是 mailto
  }
}

onUnmounted(() => clearTimeout(timer));
</script>

<template>
  <section id="contact" class="scroll-mt-24 py-16">
    <SpotlightCard class="rounded-2xl border border-white/5 bg-white/[0.02] px-6 py-16 text-center">
      <h2 class="text-xl font-medium tracking-tight text-white">联系我</h2>
      <p class="mx-auto mt-4 max-w-md text-balance leading-relaxed text-neutral-400">
        对我的经历或项目感兴趣？欢迎通过邮件或 GitHub 与我交流。
      </p>
      <div class="mt-8 flex flex-wrap justify-center gap-3">
        <a :href="`mailto:${resume.email}`" :class="buttonPrimary">{{ resume.email }}</a>
        <button type="button" :class="buttonGhost" class="cursor-pointer" @click="copyEmail">
          {{ copied ? "已复制 ✓" : "复制邮箱" }}
        </button>
        <a :href="resume.github" target="_blank" rel="noopener noreferrer" :class="buttonGhost">
          GitHub
        </a>
      </div>
    </SpotlightCard>
  </section>
</template>

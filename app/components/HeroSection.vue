<script setup lang="ts">
import { resume } from "~/data/resume";
</script>

<template>
  <section id="about" class="scroll-mt-24 py-24 text-center sm:py-32">
    <div class="enter">
      <span
        class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-neutral-400"
      >
        <span class="relative flex h-1.5 w-1.5">
          <span
            class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none"
          ></span>
          <span class="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
        </span>
        {{ resume.availability }}
      </span>
    </div>

    <h1
      class="enter mt-7 text-4xl font-semibold tracking-tight text-white sm:text-5xl"
      style="--enter-delay: 60ms"
    >
      {{ resume.name }}
    </h1>
    <p class="enter mt-3 text-lg text-neutral-500" style="--enter-delay: 120ms">
      {{ resume.title }}
    </p>
    <p
      class="enter mx-auto mt-6 max-w-md leading-relaxed text-balance text-neutral-400"
      style="--enter-delay: 180ms"
    >
      {{ resume.tagline }}
    </p>

    <div class="enter mt-10 flex flex-wrap justify-center gap-3" style="--enter-delay: 240ms">
      <a :href="`mailto:${resume.email}`" :class="buttonPrimary">联系我</a>
      <a :href="resume.github" target="_blank" rel="noopener noreferrer" :class="buttonGhost">
        GitHub
      </a>
      <a
        v-if="resume.blog"
        :href="resume.blog"
        target="_blank"
        rel="noopener noreferrer"
        :class="buttonGhost"
      >
        博客
      </a>
    </div>

    <div
      class="enter mt-10 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-xs text-neutral-600"
      style="--enter-delay: 300ms"
    >
      <span>{{ resume.location }}</span>
      <span aria-hidden="true">·</span>
      <a
        :href="`mailto:${resume.email}`"
        class="underline decoration-white/15 underline-offset-4 transition-colors duration-150 hover:text-neutral-300 hover:decoration-white/40"
      >
        {{ resume.email }}
      </a>
    </div>
  </section>
</template>

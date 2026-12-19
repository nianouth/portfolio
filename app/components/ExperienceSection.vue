<script setup lang="ts">
import { resume } from "~/data/resume";
</script>

<template>
  <section id="experience" class="scroll-mt-24 py-14">
    <SectionHeading index="03" title="经历" />
    <ol class="mt-8 space-y-10 border-l border-white/5 pl-8">
      <li v-for="(job, i) in resume.experience" :key="job.company" class="relative">
        <span
          aria-hidden="true"
          class="absolute -left-[33.5px] top-[6px] h-[7px] w-[7px] rounded-full"
          :class="i === 0 ? 'bg-white' : 'bg-neutral-600'"
        ></span>
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <h3 class="text-[15px] font-medium text-white">{{ job.role }} · {{ job.company }}</h3>
          <span class="font-mono text-xs tabular-nums text-neutral-600">{{ job.period }}</span>
        </div>
        <ul
          class="mt-2 list-disc space-y-1 pl-4 text-sm leading-relaxed text-neutral-400 marker:text-neutral-700"
        >
          <li v-for="point in job.points" :key="point">{{ point }}</li>
        </ul>
      </li>
    </ol>

    <ol class="mt-10 space-y-8 border-l border-white/5 pl-8">
      <li v-for="edu in resume.education" :key="edu.school" class="relative">
        <span
          aria-hidden="true"
          class="absolute -left-[33.5px] top-[6px] h-[7px] w-[7px] rounded-full bg-neutral-600"
        ></span>
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <h3 class="text-[15px] font-medium text-white">{{ edu.school }}</h3>
          <span class="font-mono text-xs tabular-nums text-neutral-600">{{ edu.period }}</span>
        </div>
        <p class="mt-1 text-sm text-neutral-400">{{ edu.degree }}</p>
      </li>
    </ol>
  </section>
</template>

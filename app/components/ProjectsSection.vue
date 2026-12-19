<script setup lang="ts">
import { resume } from "~/data/resume";
</script>

<template>
  <section id="projects" class="scroll-mt-24 py-14">
    <SectionHeading index="02" title="项目" />
    <div class="mt-7 grid gap-4 sm:grid-cols-2">
      <SpotlightCard
        v-for="project in resume.projects"
        :key="project.name"
        as="article"
        class="group flex flex-col rounded-xl border border-white/5 bg-white/[0.02] p-6 transition-[border-color,background-color,transform] duration-200 ease-out-strong hover:-translate-y-0.5 hover:border-white/10 hover:bg-white/[0.04]"
      >
        <h3 class="text-[15px] font-medium text-white">{{ project.name }}</h3>
        <p class="mt-2 flex-1 text-sm leading-relaxed text-neutral-400">
          {{ project.description }}
        </p>
        <ul class="mt-4 flex flex-wrap gap-1.5">
          <li v-for="tag in project.tags" :key="tag" class="font-mono text-[11px] text-neutral-600">
            {{ tag }}
          </li>
        </ul>
        <div v-if="project.link || project.repo" class="mt-5 flex gap-5 text-[13px]">
          <a
            v-if="project.link"
            :href="project.link"
            target="_blank"
            rel="noopener noreferrer"
            class="text-white underline decoration-white/20 underline-offset-4 transition-colors duration-150 hover:decoration-white/60"
          >
            在线访问
          </a>
          <a
            v-if="project.repo"
            :href="project.repo"
            target="_blank"
            rel="noopener noreferrer"
            class="text-neutral-500 transition-colors duration-150 hover:text-white"
          >
            源码
          </a>
        </div>
      </SpotlightCard>
    </div>
  </section>
</template>

<script setup lang="ts">
import { resume } from "~/data/resume";
</script>

<template>
  <section id="skills" class="scroll-mt-24 py-14">
    <SectionHeading index="01" title="技能" />
    <div class="mt-7 grid gap-4 sm:grid-cols-2">
      <SpotlightCard
        v-for="group in resume.skills"
        :key="group.group"
        class="rounded-xl border border-white/5 bg-white/[0.02] p-5 transition-colors duration-200 hover:border-white/10"
      >
        <h3 class="font-mono text-xs text-neutral-500">{{ group.group }}</h3>
        <ul class="mt-3 flex flex-wrap gap-1.5">
          <li v-for="item in group.items" :key="item" :class="chip">{{ item }}</li>
        </ul>
      </SpotlightCard>
    </div>
  </section>
</template>

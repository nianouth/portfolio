<script setup lang="ts">
import { resume } from "~/data/resume";

useSeoMeta({
  title: `${resume.name} · ${resume.title}`,
  description: resume.tagline,
  ogTitle: `${resume.name} · ${resume.title}`,
  ogDescription: resume.tagline,
  ogType: "website",
  ogUrl: "https://nianouth.github.io/portfolio/",
  twitterCard: "summary",
});
</script>

<template>
  <div>
    <HeroSection />
    <SkillsSection v-reveal />
    <ProjectsSection v-reveal />
    <ExperienceSection v-reveal />
    <ContactSection v-reveal />
  </div>
</template>

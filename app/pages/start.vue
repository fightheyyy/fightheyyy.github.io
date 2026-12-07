<script setup lang="ts">
import { publicUrl } from '~~/shared/editorial'
import { projects } from '~~/shared/projects'
useSeoMeta({ title: 'Projects', description: 'Agent Runtime, evaluation, memory, and evolution infrastructure.' })
useHead({ link: [{ rel: 'canonical', href: publicUrl('/start', useRuntimeConfig().public.siteUrl) }] })
const baseURL = useRuntimeConfig().app.baseURL
</script>
<template>
  <main id="main" class="simple-page page-shell" tabindex="-1">
    <div class="simple-title"><h1>Projects.</h1><p>From models to real work.</p><XiaobaMascot :size="64" /></div>
    <div class="prose">
      <section v-for="(project, index) in projects" :key="project.title">
        <h2 class="project-index-name">{{ String(index + 1).padStart(2, '0') }} / {{ project.title }}</h2>
        <p>{{ project.category }} · <time :datetime="project.createdAt">{{ project.createdAt.slice(0, 7) }}</time></p>
        <p>{{ project.text }}</p>
        <a :href="`${baseURL}${project.architecture.interactive}`" class="project-architecture" target="_blank" rel="noreferrer" :aria-label="`查看 ${project.title} 交互式架构图（新窗口）`">
          <img :src="`${baseURL}${project.architecture.light}`" :alt="project.architecture.alt" :width="project.architecture.width" :height="project.architecture.height" class="project-arch-img project-arch-light" loading="lazy" decoding="async" />
          <img :src="`${baseURL}${project.architecture.dark}`" :alt="project.architecture.alt" :width="project.architecture.width" :height="project.architecture.height" class="project-arch-img project-arch-dark" loading="lazy" decoding="async" />
          <span class="project-arch-hint">交互式架构图 · 点击展开细节 <span aria-hidden="true">↗</span></span>
        </a>
        <p><span class="project-stack">{{ project.stack }}</span></p>
        <p>
          <a :href="project.github" target="_blank" rel="noreferrer">GitHub ↗</a>
          <template v-if="project.path"> · <NuxtLink :to="project.path">项目笔记 →</NuxtLink></template>
          · <a :href="`${baseURL}${project.architecture.interactive}`" target="_blank" rel="noreferrer">交互式架构图 ↗</a>
        </p>
      </section>
    </div>
  </main>
</template>

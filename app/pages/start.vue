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
        <h2 class="project-index-name">
          <NuxtLink :to="`/projects/${project.slug}`" class="project-heading-link">
            <span>{{ String(index + 1).padStart(2, '0') }} / {{ project.title }}</span><span class="project-heading-arrow" aria-hidden="true">↗</span>
          </NuxtLink>
        </h2>
        <p>{{ project.category }} · <time :datetime="project.createdAt">{{ project.createdAt.slice(0, 7) }}</time></p>
        <p>{{ project.text }}</p>
        <NuxtLink :to="`/projects/${project.slug}`" class="project-architecture" :aria-label="`进入 ${project.title} 交互式架构页`">
          <img :src="`${baseURL}${project.architecture.light}`" :alt="project.architecture.alt" :width="project.architecture.width" :height="project.architecture.height" class="project-arch-img project-arch-light" loading="lazy" decoding="async" />
          <img :src="`${baseURL}${project.architecture.dark}`" :alt="project.architecture.alt" :width="project.architecture.width" :height="project.architecture.height" class="project-arch-img project-arch-dark" loading="lazy" decoding="async" />
          <span class="project-arch-hint">交互式架构图 · 点击进入沉浸浏览 <span aria-hidden="true">→</span></span>
        </NuxtLink>
        <p><span class="project-stack">{{ project.stack }}</span></p>
        <p>
          <NuxtLink :to="`/projects/${project.slug}`">交互式架构 →</NuxtLink>
          · <a :href="project.github" target="_blank" rel="noreferrer">GitHub ↗</a>
          <template v-if="project.path"> · <NuxtLink :to="project.path">项目笔记 →</NuxtLink></template>
        </p>
      </section>
    </div>
  </main>
</template>

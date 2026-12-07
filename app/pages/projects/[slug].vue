<script setup lang="ts">
import { publicUrl } from '~~/shared/editorial'
import { findProjectBySlug, projects } from '~~/shared/projects'

const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))
const project = computed(() => findProjectBySlug(slug.value))

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found' })
}

const config = useRuntimeConfig()
const baseURL = config.app.baseURL

useSeoMeta({
  title: () => `${project.value?.title ?? 'Project'} — Architecture`,
  description: () => project.value?.text ?? 'Project architecture diagram.',
})
useHead({
  link: [
    {
      rel: 'canonical',
      href: () => publicUrl(`/projects/${slug.value}`, config.public.siteUrl),
    },
  ],
})

const iframeRef = ref<HTMLIFrameElement | null>(null)
const frameHeight = ref(920)
const isDark = ref(false)
let themeObserver: MutationObserver | null = null
let resizeObserver: ResizeObserver | null = null

const iframeSrc = computed(() => {
  if (!project.value) return ''
  const theme = isDark.value ? 'dark' : 'light'
  return `${baseURL}${project.value.architecture.interactive}?theme=${theme}`
})

const rawInteractiveUrl = computed(() => {
  if (!project.value) return ''
  return `${baseURL}${project.value.architecture.interactive}`
})

function readTheme() {
  if (typeof document === 'undefined') return false
  return document.documentElement.classList.contains('dark')
}

function measureIframe() {
  const doc = iframeRef.value?.contentDocument
  if (!doc?.documentElement || !doc.body) return
  const contentRoot = doc.querySelector('.container, .page, main') as HTMLElement | null
  const contentHeight = contentRoot ? contentRoot.scrollHeight + 72 : 0
  const next = Math.max(doc.documentElement.scrollHeight, doc.body.scrollHeight, contentHeight, 920)
  if (Math.abs(next - frameHeight.value) > 4) {
    frameHeight.value = next
  }
}

function syncIframeTheme() {
  const doc = iframeRef.value?.contentDocument
  if (!doc?.documentElement) return
  doc.documentElement.setAttribute('data-theme', isDark.value ? 'dark' : 'light')
}

function onIframeLoad() {
  syncIframeTheme()
  measureIframe()
  const doc = iframeRef.value?.contentDocument
  if (doc?.body && typeof ResizeObserver !== 'undefined') {
    resizeObserver?.disconnect()
    resizeObserver = new ResizeObserver(() => measureIframe())
    resizeObserver.observe(doc.documentElement)
    resizeObserver.observe(doc.body)
  }
  requestAnimationFrame(measureIframe)
  setTimeout(measureIframe, 150)
  setTimeout(measureIframe, 600)
}

onMounted(() => {
  isDark.value = readTheme()
  if (iframeRef.value?.contentDocument?.readyState === 'complete') {
    onIframeLoad()
  }
  themeObserver = new MutationObserver(() => {
    const next = readTheme()
    if (next !== isDark.value) {
      isDark.value = next
      syncIframeTheme()
    }
  })
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
})

onBeforeUnmount(() => {
  themeObserver?.disconnect()
  resizeObserver?.disconnect()
})
</script>

<template>
  <main v-if="project" id="main" class="project-detail-page page-shell" tabindex="-1">
    <nav class="project-detail-nav" aria-label="项目切换">
      <NuxtLink to="/#projects" class="project-back-link">← Selected projects</NuxtLink>
      <div class="project-switcher">
        <NuxtLink
          v-for="item in projects"
          :key="item.slug"
          :to="`/projects/${item.slug}`"
          class="project-switch-link"
          :aria-current="item.slug === project.slug ? 'page' : undefined"
        >
          {{ item.title }}
        </NuxtLink>
      </div>
    </nav>

    <header class="project-detail-header">
      <div class="diagram-label">{{ project.label }}<span>FIGHTHEYYY</span></div>
      <h1 class="project-detail-title">{{ project.title }}</h1>
      <p class="project-positioning">{{ project.category }} · <time :datetime="project.createdAt">{{ project.createdAt.slice(0, 7) }}</time></p>
      <p class="project-detail-summary">{{ project.text }}</p>
      <span class="project-stack">{{ project.stack }}</span>
      <div class="project-links">
        <a :href="project.github" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
        <NuxtLink v-if="project.path" :to="project.path">项目笔记 <span aria-hidden="true">→</span></NuxtLink>
        <a :href="rawInteractiveUrl" target="_blank" rel="noreferrer">独立全屏打开 <span aria-hidden="true">↗</span></a>
      </div>
    </header>

    <section class="project-stage" aria-label="交互式系统架构图">
      <iframe
        ref="iframeRef"
        :key="project.slug"
        :src="iframeSrc"
        :title="project.architecture.alt"
        class="project-stage-frame"
        :style="{ height: `${frameHeight}px` }"
        @load="onIframeLoad"
      />
    </section>
  </main>
</template>

<template>
  <div class="bg-[#FAFAFA] text-slate-900 min-h-screen pt-28 pb-24">
    <div class="max-w-6xl mx-auto px-5 sm:px-8">

      <!-- Top Navigation & Header -->
      <div class="mb-10">
        <NuxtLink
          to="/#projects"
          class="inline-flex items-center gap-2 text-xs font-medium text-slate-500 hover:text-blue-600 transition-colors mb-5"
        >
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          <span>Back to Home</span>
        </NuxtLink>
        <h1 class="font-display text-3xl sm:text-5xl font-semibold text-slate-900 tracking-tight">
          All Projects
        </h1>
        <p class="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
          A complete archive of web applications, AI experiments, collaborative builds, and interactive Roblox worlds.
        </p>
      </div>

      <!-- Category Filter Tabs -->
      <div class="flex flex-wrap items-center gap-2 mb-10">
        <button
          v-for="cat in categories"
          :key="cat"
          @click="selectedCategory = cat"
          class="px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all"
          :class="
            selectedCategory === cat
              ? 'bg-slate-900 text-white shadow-sm'
              : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
          "
        >
          {{ cat }}
        </button>
      </div>

      <!-- Projects Grid -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <article
          v-for="project in filteredProjects"
          :key="project.title"
          class="group bg-white border border-slate-200/90 rounded-2xl overflow-hidden hover:border-slate-300 hover:shadow-lg transition-all flex flex-col"
        >
          <a
            :href="project.link"
            :target="project.link !== '#' ? '_blank' : undefined"
            rel="noopener"
            class="block relative aspect-[16/10] bg-slate-100 border-b border-slate-100 overflow-hidden"
          >
            <NuxtImg
              :src="project.image"
              :alt="project.title"
              format="webp"
              quality="80"
              loading="lazy"
              class="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
            />
            <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm text-[11px] font-medium text-slate-800 border border-slate-200/80">
              {{ project.category }}
            </span>
          </a>

          <div class="p-5 flex-1 flex flex-col justify-between">
            <div>
              <div class="flex items-start justify-between gap-2 mb-2">
                <h2 class="text-base font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {{ project.title }}
                </h2>
                <a
                  :href="project.link"
                  :target="project.link !== '#' ? '_blank' : undefined"
                  rel="noopener"
                  aria-label="Open project"
                  class="text-slate-400 hover:text-blue-600 transition-colors"
                >
                  <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M7 17L17 7M7 7h10v10" />
                  </svg>
                </a>
              </div>
              <p class="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                {{ project.description }}
              </p>
            </div>

            <div class="flex flex-wrap gap-1.5 pt-3 border-t border-slate-100">
              <span
                v-for="tag in project.stack"
                :key="tag"
                class="px-2 py-0.5 bg-slate-50 border border-slate-200/80 rounded text-[11px] text-slate-600"
              >
                {{ tag }}
              </span>
            </div>
          </div>
        </article>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { projects } from '~/data/portfolio'

const selectedCategory = ref('All')

const categories = computed(() => {
  const unique = new Set(projects.map((p) => p.category))
  return ['All', ...unique]
})

const filteredProjects = computed(() => {
  if (selectedCategory.value === 'All') return projects
  return projects.filter((p) => p.category === selectedCategory.value)
})

useHead({
  title: 'All Projects — Rayival Dede Saputra (Valdes)',
})
</script>

<style scoped>
.font-display {
  font-family: 'Geist', sans-serif;
}
</style>
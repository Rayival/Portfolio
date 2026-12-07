<template>
  <div class="bg-[#FAFAFA] text-slate-900 min-h-screen pt-28 pb-24">
    <div class="max-w-6xl mx-auto px-5 sm:px-8">

      <div class="mb-10">
        <NuxtLink
          to="/#content"
          class="inline-flex items-center gap-2 text-xs font-medium text-slate-500 hover:text-blue-600 transition-colors mb-5"
        >
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          <span>Back to Home</span>
        </NuxtLink>
        <h1 class="font-display text-3xl sm:text-5xl font-semibold text-slate-900 tracking-tight">
          Creative Content & Videos
        </h1>
        <p class="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
          Educational breakdowns on algorithms, data structures, AI prototyping, and my journey as an Informatics student.
        </p>
      </div>

      <!-- Filter Tabs -->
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

      <!-- Content Grid -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <a
          v-for="item in filteredContents"
          :key="item.title"
          :href="item.link"
          target="_blank"
          rel="noopener"
          class="group bg-white border border-slate-200/90 rounded-2xl p-4 hover:border-slate-300 hover:shadow-lg transition-all flex flex-col justify-between"
        >
          <div>
            <div class="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-slate-100 mb-4">
              <NuxtImg
                :src="item.image"
                :alt="item.title"
                format="webp"
                quality="80"
                loading="lazy"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent"></div>
              <div class="absolute top-3 left-3 right-3 flex items-center justify-between">
                <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 text-[11px] font-medium text-slate-900">
                  <Icon :icon="item.icon" class="text-sm" />
                  <span>{{ item.platform }}</span>
                </span>
                <span class="px-2.5 py-1 rounded-full bg-slate-900/75 text-[11px] font-medium text-white">
                  {{ item.category }}
                </span>
              </div>
              <div class="absolute inset-0 flex items-center justify-center">
                <div class="w-12 h-12 rounded-full bg-white/95 text-slate-900 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <Icon icon="mdi:play" class="text-2xl ml-0.5" />
                </div>
              </div>
            </div>

            <h2 class="text-base font-semibold text-slate-900 group-hover:text-blue-600 transition-colors mb-1.5">
              {{ item.title }}
            </h2>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {{ item.description }}
            </p>
          </div>
        </a>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Icon } from '@iconify/vue'
import { creativeContents } from '~/data/portfolio'

const selectedCategory = ref('All')

const categories = computed(() => {
  const unique = new Set(creativeContents.map((c) => c.category))
  return ['All', ...unique]
})

const filteredContents = computed(() => {
  if (selectedCategory.value === 'All') return creativeContents
  return creativeContents.filter((c) => c.category === selectedCategory.value)
})

useHead({
  title: 'Creative Content — Rayival Dede Saputra (Valdes)',
})
</script>

<style scoped>
.font-display {
  font-family: 'Geist', sans-serif;
}
</style>
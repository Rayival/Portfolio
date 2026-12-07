<!-- components/Header.vue -->
<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="
      isScrolled
        ? 'bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-sm'
        : 'bg-white/75 backdrop-blur-sm border-b border-slate-200/50'
    "
  >
    <div class="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
      
      <!-- Brand Identity -->
      <NuxtLink to="/" class="flex items-center gap-3 group">
        <div class="w-8 h-8 rounded-full overflow-hidden border border-slate-200 bg-slate-100 shrink-0 group-hover:border-blue-500 transition-colors">
          <NuxtImg
            src="/ava-valdes.png"
            alt="Valdes"
            format="webp"
            width="32"
            height="32"
            class="w-full h-full object-cover"
          />
        </div>
        <div class="flex items-center gap-2">
          <span class="font-display font-semibold text-base sm:text-lg tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors">
            Valdes
          </span>
          <span class="hidden sm:inline-block w-1 h-1 rounded-full bg-slate-300"></span>
          <span class="hidden sm:inline text-xs text-slate-400 font-normal">
            Rayival Dede Saputra
          </span>
        </div>
      </NuxtLink>

      <!-- Desktop Navigation -->
      <nav class="hidden md:flex items-center gap-1 p-1 bg-slate-100/80 border border-slate-200/70 rounded-full">
        <NuxtLink
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="px-4 py-1.5 text-xs font-medium rounded-full transition-all"
          :class="
            isActiveRoute(item.routeMatch)
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          "
        >
          {{ item.name }}
        </NuxtLink>
      </nav>

      <!-- Right CTA & Mobile Toggle -->
      <div class="flex items-center gap-2.5">
        <NuxtLink
          to="/#contact"
          class="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 hover:bg-blue-600 text-white text-xs font-medium transition-colors shadow-sm"
        >
          <span>Let's Talk</span>
          <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M7 17L17 7M7 7h10v10" />
          </svg>
        </NuxtLink>

        <!-- Mobile Hamburger -->
        <button
          @click="isMobileMenuOpen = !isMobileMenuOpen"
          class="md:hidden w-9 h-9 flex items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors"
          aria-label="Toggle Menu"
        >
          <svg v-if="!isMobileMenuOpen" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

    </div>

    <!-- Mobile Navigation Dropdown -->
    <Transition name="slide-down">
      <div
        v-if="isMobileMenuOpen"
        class="md:hidden border-b border-slate-200 bg-white/95 backdrop-blur-xl px-5 py-4 shadow-lg"
      >
        <nav class="flex flex-col space-y-1">
          <NuxtLink
            v-for="item in navItems"
            :key="item.path"
            :to="item.path"
            @click="isMobileMenuOpen = false"
            class="px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50 transition-colors flex items-center justify-between"
          >
            <span>{{ item.name }}</span>
            <svg class="w-4 h-4 text-slate-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </NuxtLink>
        </nav>
      </div>
    </Transition>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const isMobileMenuOpen = ref(false)
const isScrolled = ref(false)

const navItems = [
  { name: 'About', path: '/#about', routeMatch: null },
  { name: 'Projects', path: '/#projects', routeMatch: '/projects' },
  { name: 'Content', path: '/#content', routeMatch: '/content' },
  { name: 'Certifications', path: '/#certifications', routeMatch: '/certifications' },
  { name: 'Contact', path: '/#contact', routeMatch: null },
]

const isActiveRoute = (matchPath) => {
  if (!matchPath) return false
  return route.path === matchPath
}

const handleScroll = () => {
  isScrolled.value = window.scrollY > 16
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.font-display {
  font-family: 'Geist', sans-serif;
}

.slide-down-enter-active,
.slide-down-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
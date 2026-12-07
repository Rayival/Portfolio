<!-- components/Footer.vue -->
<template>
  <footer class="bg-white border-t border-slate-200/80 text-slate-600 relative">
    <div class="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-16">

      <!-- Top Grid -->
      <div class="grid md:grid-cols-12 gap-10 items-start">

        <!-- Brand & Summary -->
        <div class="md:col-span-6 flex flex-col items-start">
          <div class="flex items-center gap-2.5 mb-3">
            <span class="font-display text-lg font-semibold text-slate-900">
              Rayival Dede Saputra
            </span>
            <span class="px-2.5 py-0.5 text-[11px] font-medium rounded-full bg-blue-50 text-blue-700 border border-blue-100">
              Valdes
            </span>
          </div>

          <p class="text-sm text-slate-500 leading-relaxed max-w-md mb-6">
            Web Developer, Roblox Developer, and Tech Content Creator based in Tasikmalaya — crafting clean interfaces and purposeful digital products.
          </p>

          <!-- Social Icon Pills -->
          <div class="flex items-center gap-2.5">
            <a
              v-for="social in footerSocials"
              :key="social.label"
              :href="social.href"
              target="_blank"
              rel="noopener"
              :aria-label="social.label"
              class="w-9 h-9 rounded-full bg-slate-50 border border-slate-200/90 flex items-center justify-center text-slate-600 hover:text-white hover:bg-slate-900 hover:border-slate-900 transition-all"
            >
              <Icon :icon="social.icon" class="text-base" />
            </a>
          </div>
        </div>

        <!-- Navigation & Archive Links -->
        <div class="md:col-span-6 flex md:justify-end gap-12 sm:gap-16 text-sm">
          <div>
            <p class="text-xs font-semibold uppercase tracking-wider text-slate-900 mb-4">
              Sections
            </p>
            <ul class="space-y-2.5 text-xs sm:text-sm">
              <li>
                <NuxtLink to="/#about" class="text-slate-500 hover:text-blue-600 transition-colors">
                  About
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/#projects" class="text-slate-500 hover:text-blue-600 transition-colors">
                  Projects
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/#content" class="text-slate-500 hover:text-blue-600 transition-colors">
                  Content
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/#certifications" class="text-slate-500 hover:text-blue-600 transition-colors">
                  Certifications
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/#contact" class="text-slate-500 hover:text-blue-600 transition-colors">
                  Contact
                </NuxtLink>
              </li>
            </ul>
          </div>

          <div>
            <p class="text-xs font-semibold uppercase tracking-wider text-slate-900 mb-4">
              Archives
            </p>
            <ul class="space-y-2.5 text-xs sm:text-sm">
              <li>
                <NuxtLink to="/projects" class="text-slate-500 hover:text-blue-600 transition-colors inline-flex items-center gap-1">
                  <span>All Projects</span>
                  <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M7 17L17 7M7 7h10v10" />
                  </svg>
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/content" class="text-slate-500 hover:text-blue-600 transition-colors inline-flex items-center gap-1">
                  <span>All Content</span>
                  <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M7 17L17 7M7 7h10v10" />
                  </svg>
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/certifications" class="text-slate-500 hover:text-blue-600 transition-colors inline-flex items-center gap-1">
                  <span>All Certifications</span>
                  <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M7 17L17 7M7 7h10v10" />
                  </svg>
                </NuxtLink>
              </li>
              <li>
                <a href="mailto:dederayival19@gmail.com" class="text-slate-500 hover:text-blue-600 transition-colors inline-flex items-center gap-1">
                  <span>Email Me</span>
                  <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M7 17L17 7M7 7h10v10" />
                  </svg>
                </a>
              </li>
            </ul>
          </div>
        </div>

      </div>

      <!-- Divider & Copyright -->
      <div class="border-t border-slate-100 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-400">
        <p>© {{ new Date().getFullYear() }} Rayival Dede Saputra (Valdes). All rights reserved.</p>
        <p class="flex items-center gap-2">
          <span>Tasikmalaya, Indonesia</span>
          <span class="w-1 h-1 rounded-full bg-slate-300"></span>
          <span>Built with Vue, Nuxt & Tailwind CSS</span>
        </p>
      </div>

    </div>

    <!-- Smooth Back To Top -->
    <Transition name="fade">
      <button
        v-if="showButton"
        @click="scrollToTop"
        aria-label="Scroll to top"
        class="fixed bottom-6 right-6 z-40 w-10 h-10 rounded-full bg-slate-900 hover:bg-blue-600 text-white shadow-lg flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
      >
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>
    </Transition>
  </footer>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { Icon } from '@iconify/vue'

const showButton = ref(false)

const footerSocials = [
  { label: 'GitHub', href: 'https://github.com/Rayival', icon: 'mdi:github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rayival-dede-saputra-3a06892b3/', icon: 'mdi:linkedin' },
  { label: 'Instagram', href: 'https://instagram.com/rayivaldedesaputra_', icon: 'mdi:instagram' },
  { label: 'TikTok', href: 'https://tiktok.com/@ryvlzz', icon: 'ic:baseline-tiktok' },
  { label: 'YouTube', href: 'https://www.youtube.com/@rayivaldedesaputra', icon: 'mdi:youtube' },
]

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const handleScroll = () => {
  showButton.value = window.scrollY > 320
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

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(8px);
}
</style>
<template>
  <!-- Modal Preview Sertifikat -->
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="activeCert"
        class="fixed inset-0 z-[200] flex items-center justify-center p-4"
        @click.self="activeCert = null"
      >
        <div class="absolute inset-0 bg-slate-950/65 backdrop-blur-sm" @click="activeCert = null" />
        <div class="relative bg-white border border-slate-200 max-w-2xl w-full rounded-2xl overflow-hidden shadow-2xl z-10">
          <div class="flex items-center justify-between px-6 py-4 border-b border-slate-100">
            <div class="flex items-center gap-2.5 min-w-0">
              <span class="font-semibold text-slate-900 text-sm truncate">{{ activeCert.title }}</span>
              <span class="px-2.5 py-0.5 text-[11px] font-medium rounded-full bg-blue-50 text-blue-700 shrink-0">
                {{ activeCert.issued }}
              </span>
            </div>
            <button
              @click="activeCert = null"
              aria-label="Close modal"
              class="w-8 h-8 flex items-center justify-center rounded-full text-slate-400 hover:text-slate-900 hover:bg-slate-100 shrink-0"
            >
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div class="p-6">
            <div class="bg-slate-50 rounded-xl border border-slate-200/80 p-3 mb-5">
              <NuxtImg
                :src="activeCert.image"
                :alt="activeCert.title"
                format="webp"
                quality="85"
                class="w-full rounded-lg object-contain max-h-72 mx-auto"
              />
            </div>

            <div v-if="activeCert.skills?.length" class="flex flex-wrap gap-1.5 mb-5">
              <span
                v-for="skill in activeCert.skills"
                :key="skill"
                class="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-[11px] font-medium"
              >
                {{ skill }}
              </span>
            </div>

            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-100">
              <div>
                <p class="text-sm font-semibold text-slate-900">{{ activeCert.issuer }}</p>
                <p class="text-xs text-slate-500 mt-0.5">
                  Diterbitkan {{ activeCert.issued }}
                  <span v-if="activeCert.validUntil"> · Berlaku hingga {{ activeCert.validUntil }}</span>
                </p>
                <p v-if="activeCert.credentialId" class="text-[11px] font-mono text-slate-400 mt-1">
                  ID Kredensial: {{ activeCert.credentialId }}
                </p>
              </div>
              <a
                v-if="activeCert.link && activeCert.link !== '#'"
                :href="activeCert.link"
                target="_blank"
                rel="noopener"
                class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-blue-600 text-white text-xs font-medium transition-colors shrink-0"
              >
                <span>Tampilkan Kredensial</span>
                <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>

  <div class="bg-[#FAFAFA] text-slate-900 min-h-screen pt-28 pb-24">
    <div class="max-w-6xl mx-auto px-5 sm:px-8">

      <!-- Header -->
      <div class="mb-10">
        <NuxtLink
          to="/#certifications"
          class="inline-flex items-center gap-2 text-xs font-medium text-slate-500 hover:text-blue-600 transition-colors mb-5"
        >
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          <span>Back to Home</span>
        </NuxtLink>
        <h1 class="font-display text-3xl sm:text-5xl font-semibold text-slate-900 tracking-tight">
          Licenses & Certifications ({{ certifications.length }})
        </h1>
        <p class="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
          Verified national competency credentials, Google Cloud & AI specializations, and software engineering certifications.
        </p>
      </div>

      <!-- Category Filter Pills -->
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

      <!-- All Certifications Grid -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <article
          v-for="cert in filteredCerts"
          :key="cert.title"
          @click="activeCert = cert"
          class="group bg-white border border-slate-200/90 hover:border-blue-200 rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer hover:shadow-lg flex flex-col"
        >
          <!-- Foto Sertifikat Asli -->
          <div class="aspect-[16/10] bg-slate-50 border-b border-slate-100 p-4 flex items-center justify-center overflow-hidden">
            <NuxtImg
              :src="cert.image"
              :alt="cert.title"
              format="webp"
              quality="80"
              loading="lazy"
              class="w-full h-full object-contain rounded-lg group-hover:scale-105 transition-transform duration-300"
            />
          </div>

          <!-- Content & Skills -->
          <div class="p-5 flex-1 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between gap-2 text-xs mb-1.5">
                <span class="font-semibold text-blue-600 truncate">{{ cert.issuer }}</span>
                <span class="text-slate-400 shrink-0">{{ cert.issued }}</span>
              </div>

              <h2 class="text-base font-semibold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                {{ cert.title }}
              </h2>

              <p v-if="cert.credentialId" class="text-[11px] font-mono text-slate-400 mt-1 truncate">
                ID: {{ cert.credentialId }}
              </p>

              <p class="text-xs text-slate-600 mt-2.5 leading-relaxed line-clamp-2">
                {{ cert.description }}
              </p>

              <!-- Skills Badges -->
              <div v-if="cert.skills?.length" class="flex flex-wrap gap-1.5 mt-3.5">
                <span
                  v-for="skill in cert.skills"
                  :key="skill"
                  class="px-2 py-0.5 bg-slate-50 border border-slate-200/80 rounded-md text-[11px] font-medium text-slate-600"
                >
                  {{ skill }}
                </span>
              </div>
            </div>

            <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-slate-500 group-hover:text-slate-900">
              <span>{{ cert.validUntil ? `Valid until ${cert.validUntil}` : cert.category }}</span>
              <span class="inline-flex items-center gap-1">
                <span>Preview</span>
                <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M7 17L17 7M7 7h10v10" />
                </svg>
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
import { certifications } from '~/data/portfolio'

const selectedCategory = ref('All')
const activeCert = ref(null)

const categories = computed(() => {
  const unique = new Set(certifications.map((c) => c.category))
  return ['All', ...unique]
})

const filteredCerts = computed(() => {
  if (selectedCategory.value === 'All') return certifications
  return certifications.filter((c) => c.category === selectedCategory.value)
})

useHead({
  title: 'Licenses & Certifications — Rayival Dede Saputra (Valdes)',
})
</script>

<style scoped>
.font-display {
  font-family: 'Geist', sans-serif;
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>
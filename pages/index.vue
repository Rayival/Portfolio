<template>
  <!-- CERTIFICATE LIGHTBOX MODAL -->
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="activeCert"
        class="fixed inset-0 z-[200] flex items-center justify-center p-4"
        @click.self="closeCert"
      >
        <div class="absolute inset-0 bg-slate-950/65 backdrop-blur-sm" @click="closeCert" />
        <div class="relative bg-white border border-slate-200 max-w-2xl w-full rounded-2xl overflow-hidden shadow-2xl z-10">
          <!-- Header -->
          <div class="flex items-center justify-between px-6 py-4 border-b border-slate-100">
            <div class="flex items-center gap-2.5 min-w-0">
              <span class="font-semibold text-slate-900 text-sm truncate">{{ activeCert.title }}</span>
              <span class="px-2.5 py-0.5 text-[11px] font-medium rounded-full bg-blue-50 text-blue-700 border border-blue-100 shrink-0">
                {{ activeCert.issued }}
              </span>
            </div>
            <button
              @click="closeCert"
              aria-label="Close modal"
              class="w-8 h-8 flex items-center justify-center rounded-full text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-colors shrink-0"
            >
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          <!-- Body -->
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

            <!-- Skills in Modal -->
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

  <div class="bg-[#FAFAFA] text-slate-900 font-sans selection:bg-blue-600 selection:text-white overflow-x-hidden min-h-screen">

    <!-- ═══════════════════════════════════════════
         HERO SECTION (Editorial Split + Subtle Mesh)
    ═══════════════════════════════════════════ -->
    <section id="home" class="relative pt-28 sm:pt-36 pb-20 sm:pb-28 border-b border-slate-200/80 bg-white overflow-hidden">
      <div class="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:28px_28px] opacity-35 pointer-events-none"></div>
      <div class="absolute -top-32 right-0 w-[520px] h-[520px] bg-blue-100/50 rounded-full blur-3xl pointer-events-none"></div>

      <div class="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div class="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">

          <!-- Left Column -->
          <div class="lg:col-span-7 flex flex-col items-start">
            <div class="reveal inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200/90 shadow-sm mb-7">
              <span class="relative flex h-2 w-2">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
                <span class="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              <span class="text-xs font-medium text-slate-700">{{ profile.status }}</span>
            </div>

            <div class="reveal reveal-d1 flex flex-wrap items-center gap-2 mb-3">
              <span class="text-sm sm:text-base font-semibold text-blue-600">{{ profile.name }}</span>
              <span class="text-xs font-medium px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                / {{ profile.moniker }}
              </span>
            </div>

            <h1 class="reveal reveal-d1 font-display text-3xl sm:text-5xl lg:text-[54px] font-semibold text-slate-900 tracking-tight leading-[1.1] mb-6">
              Crafting clean web experiences, interactive worlds, and
              <span class="text-blue-600">tech stories.</span>
            </h1>

            <p class="reveal reveal-d2 text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed mb-8">
              {{ profile.subheadline }}
            </p>

            <!-- Action Buttons -->
            <div class="reveal reveal-d3 flex flex-wrap items-center gap-3.5 mb-12">
              <a
                href="#projects"
                class="px-6 py-3 bg-slate-900 hover:bg-blue-600 text-white text-sm font-medium rounded-full transition-all duration-200 shadow-sm hover:shadow-md inline-flex items-center gap-2"
              >
                <span>Explore Selected Works</span>
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 5v14M19 12l-7 7-7-7" />
                </svg>
              </a>
              <a
                href="#contact"
                class="px-6 py-3 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 hover:border-slate-300 text-sm font-medium rounded-full transition-all duration-200"
              >
                Get in Touch
              </a>
            </div>

            <!-- Clean Architectural Metrics -->
            <div ref="statsRef" class="reveal reveal-d4 grid grid-cols-3 gap-6 sm:gap-10 pt-7 border-t border-slate-200/80 w-full max-w-lg">
              <div v-for="stat in animatedStats" :key="stat.label">
                <div class="font-display text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">
                  {{ stat.displayed }}<span class="text-blue-600">{{ stat.suffix }}</span>
                </div>
                <div class="text-xs sm:text-sm text-slate-500 mt-1">{{ stat.label }}</div>
              </div>
            </div>
          </div>

          <!-- Right Column: Layered Portrait Card -->
          <div class="lg:col-span-5 reveal reveal-d2 flex justify-center lg:justify-end">
            <div class="relative w-full max-w-[360px]">
              <div class="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl bg-blue-600/10 border border-blue-200/60 pointer-events-none"></div>

              <div
                @click="isAvaToggled = !isAvaToggled"
                class="relative bg-white p-3 rounded-3xl border border-slate-200 shadow-xl cursor-pointer group select-none"
              >
                <div class="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-slate-100">
                  <NuxtImg
                    :src="profile.photoReal"
                    :alt="profile.name"
                    format="webp"
                    quality="85"
                    class="absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out"
                    :class="{
                      'opacity-0 scale-105': isAvaToggled,
                      'lg:group-hover:opacity-0 lg:group-hover:scale-105': !isAvaToggled
                    }"
                  />
                  <NuxtImg
                    :src="profile.photoAvatar"
                    alt="Valdes Avatar"
                    format="webp"
                    quality="85"
                    class="absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out opacity-0 scale-95"
                    :class="{
                      'opacity-100 scale-100': isAvaToggled,
                      'lg:group-hover:opacity-100 lg:group-hover:scale-100': !isAvaToggled
                    }"
                  />

                  <!-- Floating Caption Pill -->
                  <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200/80 shadow-sm">
                    <div>
                      <p class="text-xs font-semibold text-slate-900 leading-none">
                        {{ isAvaToggled ? 'Valdes Digital Persona' : 'Rayival Dede Saputra' }}
                      </p>
                      <p class="text-[11px] text-slate-500 mt-1">{{ profile.location }}</p>
                    </div>
                    <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 text-blue-600 text-[11px] font-medium">
                      <span>{{ isAvaToggled ? 'Photo' : 'Avatar' }}</span>
                      <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                        <path d="M3 3v5h5" />
                        <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                        <path d="M16 16h5v5" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════
         CORE STACK BAR
    ═══════════════════════════════════════════ -->
    <div class="bg-[#FAFAFA] border-b border-slate-200/80 py-4">
      <div class="max-w-6xl mx-auto px-5 sm:px-8 flex flex-wrap items-center justify-between gap-4">
        <span class="text-xs font-semibold uppercase tracking-wider text-slate-400">Core Technologies</span>
        <div class="flex flex-wrap items-center gap-2">
          <div
            v-for="skill in heroSkills"
            :key="skill.name"
            class="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200/90 rounded-full text-xs font-medium text-slate-700 shadow-sm"
          >
            <Icon :icon="skill.icon" class="text-sm" />
            <span>{{ skill.name }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- ═══════════════════════════════════════════
         01 · ABOUT (Editorial Bento Layout)
    ═══════════════════════════════════════════ -->
    <section id="about" class="scroll-mt-20 py-20 sm:py-28 border-b border-slate-200/80">
      <div class="max-w-6xl mx-auto px-5 sm:px-8">

        <div class="reveal max-w-2xl mb-12 sm:mb-14">
          <span class="text-xs font-semibold uppercase tracking-widest text-blue-600">01 · About Me</span>
          <h2 class="font-display text-2xl sm:text-4xl font-semibold text-slate-900 tracking-tight mt-2">
            Disciplined engineering paired with creative curiosity.
          </h2>
        </div>

        <div class="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">

          <!-- Left Bento Column (7 Cols) -->
          <div class="lg:col-span-7 space-y-6">
            <div class="reveal p-6 sm:p-8 bg-white border border-slate-200/90 rounded-2xl shadow-sm">
              <p class="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
                I’m an Informatics Engineering student at <strong class="font-semibold text-slate-900">Universitas Perjuangan Tasikmalaya</strong>, building upon a practical software engineering foundation from <strong class="font-semibold text-slate-900">SMKN 4 Tasikmalaya (PPLG)</strong>.
              </p>
              <p class="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                Whether architecting responsive web interfaces, scripting interactive worlds on Roblox, or breaking down programming concepts into short-form videos, I focus on clarity, usability, and meaningful impact.
              </p>
              <div class="flex flex-wrap gap-2 pt-4 border-t border-slate-100">
                <span
                  v-for="tech in techStack"
                  :key="tech"
                  class="px-3 py-1 bg-slate-50 border border-slate-200/80 rounded-full text-xs font-medium text-slate-600"
                >
                  {{ tech }}
                </span>
              </div>
            </div>

            <!-- 3 Pillars -->
            <div class="grid sm:grid-cols-3 gap-4">
              <div
                v-for="role in roles"
                :key="role.name"
                class="reveal p-5 bg-white border border-slate-200/90 rounded-2xl hover:border-blue-200 hover:shadow-md transition-all"
              >
                <div class="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                  <Icon :icon="role.icon" class="w-5 h-5" />
                </div>
                <h3 class="text-sm font-semibold text-slate-900 mb-1.5">{{ role.name }}</h3>
                <p class="text-xs text-slate-500 leading-relaxed">{{ role.desc }}</p>
              </div>
            </div>
          </div>

          <!-- Right Column: Education Timeline (5 Cols) -->
          <div class="lg:col-span-5">
            <div class="reveal p-6 sm:p-7 bg-white border border-slate-200/90 rounded-2xl shadow-sm">
              <div class="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
                <h3 class="text-sm font-semibold text-slate-900">Education Journey</h3>
                <span class="text-xs font-medium text-slate-400">2013 – Present</span>
              </div>

              <div class="relative space-y-5 before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-px before:bg-slate-200">
                <div
                  v-for="edu in education"
                  :key="edu.school"
                  class="relative flex items-start gap-4 pl-1"
                >
                  <div class="relative z-10 w-9 h-9 rounded-xl bg-white border border-slate-200 p-1.5 flex items-center justify-center shrink-0 shadow-sm">
                    <NuxtImg
                      :src="edu.logo"
                      :alt="edu.school"
                      width="36"
                      height="36"
                      format="webp"
                      loading="lazy"
                      class="w-full h-full object-contain"
                    />
                  </div>
                  <div class="flex-1 min-w-0 pt-0.5">
                    <div class="flex items-center justify-between gap-2">
                      <span class="text-[11px] font-semibold text-blue-600">{{ edu.year }}</span>
                      <span class="text-[11px] text-slate-400">{{ edu.level }}</span>
                    </div>
                    <h4 class="text-sm font-semibold text-slate-900 mt-0.5 leading-snug">{{ edu.school }}</h4>
                    <p v-if="edu.major" class="text-xs text-slate-500 mt-0.5">{{ edu.major }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════
         02 · SELECTED PROJECTS (1 Spotlight + 3 Grid + View All)
    ═══════════════════════════════════════════ -->
    <section id="projects" class="scroll-mt-20 py-20 sm:py-28 border-b border-slate-200/80 bg-white">
      <div class="max-w-6xl mx-auto px-5 sm:px-8">

        <!-- Header + View All -->
        <div class="reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 sm:mb-14">
          <div>
            <span class="text-xs font-semibold uppercase tracking-widest text-blue-600">02 · Selected Works</span>
            <h2 class="font-display text-2xl sm:text-4xl font-semibold text-slate-900 tracking-tight mt-2">
              Featured Projects & Interactive Builds
            </h2>
          </div>
          <NuxtLink
            to="/projects"
            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 hover:bg-blue-600 text-white text-xs sm:text-sm font-medium transition-all self-start sm:self-auto shadow-sm"
          >
            <span>View All Projects ({{ projects.length }})</span>
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </NuxtLink>
        </div>

        <!-- SPOTLIGHT PROJECT (#1: Valdes Store) -->
        <article
          v-if="spotlightProject"
          class="reveal group bg-[#FAFAFA] border border-slate-200/90 rounded-3xl overflow-hidden hover:border-blue-200 hover:shadow-xl transition-all duration-300 grid lg:grid-cols-12 mb-8"
        >
          <a
            :href="spotlightProject.link"
            :target="spotlightProject.link !== '#' ? '_blank' : undefined"
            rel="noopener"
            class="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto bg-slate-100 border-b lg:border-b-0 lg:border-r border-slate-200/80 overflow-hidden"
          >
            <NuxtImg
              :src="spotlightProject.image"
              :alt="spotlightProject.title"
              format="webp"
              quality="85"
              class="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
            />
            <div class="absolute top-4 left-4 flex items-center gap-2">
              <span class="px-3 py-1 rounded-full bg-blue-600 text-white text-[11px] font-medium shadow-sm">
                Featured Spotlight
              </span>
              <span class="px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-slate-800 text-[11px] font-medium border border-slate-200/80">
                {{ spotlightProject.category }}
              </span>
            </div>
          </a>

          <div class="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <span class="text-xs font-medium text-slate-400">{{ spotlightProject.year }}</span>
              <h3 class="font-display text-2xl sm:text-3xl font-semibold text-slate-900 group-hover:text-blue-600 transition-colors mt-1 mb-3">
                {{ spotlightProject.title }}
              </h3>
              <p class="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                {{ spotlightProject.description }}
              </p>

              <div class="flex flex-wrap gap-1.5 mb-8">
                <span
                  v-for="tag in spotlightProject.stack"
                  :key="tag"
                  class="px-3 py-1 bg-white border border-slate-200/90 rounded-full text-xs font-medium text-slate-600"
                >
                  {{ tag }}
                </span>
              </div>
            </div>

            <div>
              <a
                :href="spotlightProject.link"
                :target="spotlightProject.link !== '#' ? '_blank' : undefined"
                rel="noopener"
                class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-slate-900 text-slate-900 hover:text-white border border-slate-200 hover:border-slate-900 text-xs sm:text-sm font-medium transition-all"
              >
                <span>Launch Live Project</span>
                <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M7 17L17 7M7 7h10v10" />
                </svg>
              </a>
            </div>
          </div>
        </article>

        <!-- SECONDARY FEATURED GRID (3 Columns) -->
        <div class="grid md:grid-cols-3 gap-6">
          <article
            v-for="project in secondaryProjects"
            :key="project.title"
            class="reveal group bg-[#FAFAFA] border border-slate-200/90 rounded-2xl overflow-hidden hover:border-slate-300 hover:shadow-lg transition-all duration-300 flex flex-col"
          >
            <a
              :href="project.link"
              target="_blank"
              rel="noopener"
              class="block relative aspect-[16/10] bg-slate-100 border-b border-slate-200/80 overflow-hidden"
            >
              <NuxtImg
                :src="project.image"
                :alt="project.title"
                format="webp"
                quality="85"
                loading="lazy"
                class="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm border border-slate-200/80 text-[11px] font-medium text-slate-800">
                {{ project.category }}
              </span>
            </a>

            <div class="p-5 flex-1 flex flex-col justify-between">
              <div>
                <div class="flex items-start justify-between gap-3 mb-2">
                  <h3 class="text-base sm:text-lg font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {{ project.title }}
                  </h3>
                  <a
                    :href="project.link"
                    target="_blank"
                    rel="noopener"
                    aria-label="Open project"
                    class="w-7 h-7 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all shrink-0"
                  >
                    <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M7 17L17 7M7 7h10v10" />
                    </svg>
                  </a>
                </div>
                <p class="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  {{ project.description }}
                </p>
              </div>

              <div class="flex flex-wrap gap-1.5 pt-3.5 border-t border-slate-200/70">
                <span
                  v-for="tag in project.stack"
                  :key="tag"
                  class="px-2.5 py-0.5 bg-white border border-slate-200/80 rounded-md text-[11px] font-medium text-slate-600"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
          </article>
        </div>

      </div>
    </section>

    <!-- ═══════════════════════════════════════════
         03 · CREATIVE CONTENT (With View All)
    ═══════════════════════════════════════════ -->
    <section id="content" class="scroll-mt-20 py-20 sm:py-28 border-b border-slate-200/80">
      <div class="max-w-6xl mx-auto px-5 sm:px-8">

        <div class="reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 sm:mb-14">
          <div>
            <span class="text-xs font-semibold uppercase tracking-widest text-blue-600">03 · Content & Media</span>
            <h2 class="font-display text-2xl sm:text-4xl font-semibold text-slate-900 tracking-tight mt-2">
              Tech Stories, Tutorials & Experiments
            </h2>
          </div>
          <NuxtLink
            to="/content"
            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-slate-900 text-slate-800 hover:text-white border border-slate-200 hover:border-slate-900 text-xs sm:text-sm font-medium transition-all self-start sm:self-auto shadow-sm"
          >
            <span>View All Content</span>
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </NuxtLink>
        </div>

        <div class="grid md:grid-cols-3 gap-6">
          <a
            v-for="item in featuredContent"
            :key="item.title"
            :href="item.link"
            target="_blank"
            rel="noopener"
            class="reveal group bg-white border border-slate-200/90 rounded-2xl p-4 hover:border-slate-300 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div class="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-slate-100 mb-4">
                <NuxtImg
                  :src="item.image"
                  :alt="item.title"
                  format="webp"
                  quality="80"
                  loading="lazy"
                  class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-transparent"></div>

                <div class="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm text-[11px] font-medium text-slate-900 shadow-sm">
                    <Icon :icon="item.icon" class="text-sm" />
                    <span>{{ item.platform }}</span>
                  </span>
                  <span class="px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-sm text-[11px] font-medium text-white">
                    {{ item.category }}
                  </span>
                </div>

                <div class="absolute inset-0 flex items-center justify-center">
                  <div class="w-12 h-12 rounded-full bg-white/95 text-slate-900 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    <Icon icon="mdi:play" class="text-2xl ml-0.5" />
                  </div>
                </div>

                <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white/95 text-xs font-medium">
                  <span>{{ item.handle }}</span>
                  <span class="inline-flex items-center gap-1">
                    <span>Watch Reel</span>
                    <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M7 17L17 7M7 7h10v10" />
                    </svg>
                  </span>
                </div>
              </div>

              <h3 class="text-base font-semibold text-slate-900 group-hover:text-blue-600 transition-colors mb-1.5">
                {{ item.title }}
              </h3>
              <p class="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                {{ item.description }}
              </p>
            </div>
          </a>
        </div>

      </div>
    </section>

    <!-- ═══════════════════════════════════════════
         04 · CERTIFICATIONS (Real Certificate Photos — NO Icons)
    ═══════════════════════════════════════════ -->
    <section id="certifications" class="scroll-mt-20 py-20 sm:py-28 border-b border-slate-200/80 bg-white">
      <div class="max-w-6xl mx-auto px-5 sm:px-8">

        <div class="reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 sm:mb-14">
          <div>
            <span class="text-xs font-semibold uppercase tracking-widest text-blue-600">04 · Licenses & Credentials</span>
            <h2 class="font-display text-2xl sm:text-4xl font-semibold text-slate-900 tracking-tight mt-2">
              Verified Certifications & Skills
            </h2>
          </div>
          <NuxtLink
            to="/certifications"
            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 hover:bg-blue-600 text-white text-xs sm:text-sm font-medium transition-all self-start sm:self-auto shadow-sm"
          >
            <span>View All Certifications ({{ certifications.length }})</span>
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </NuxtLink>
        </div>

        <!-- 2x2 Visual Certificate Showcase Cards -->
        <div class="grid md:grid-cols-2 gap-6">
          <article
            v-for="cert in featuredCerts"
            :key="cert.title"
            @click="openCert(cert)"
            class="reveal group bg-[#FAFAFA] hover:bg-white border border-slate-200/90 hover:border-blue-200 rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer hover:shadow-lg flex flex-col sm:flex-row"
          >
            <!-- Foto Sertifikat Asli -->
            <div class="sm:w-48 md:w-52 aspect-[16/10] sm:aspect-auto bg-slate-100 border-b sm:border-b-0 sm:border-r border-slate-200/80 p-3 flex items-center justify-center shrink-0 overflow-hidden">
              <NuxtImg
                :src="cert.image"
                :alt="cert.title"
                format="webp"
                quality="80"
                loading="lazy"
                class="w-full h-full object-contain rounded-lg group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <!-- Detail Sertifikat & Skills -->
            <div class="p-5 flex-1 flex flex-col justify-between min-w-0">
              <div>
                <div class="flex items-center justify-between gap-2 mb-1">
                  <span class="text-xs font-semibold text-blue-600 truncate">{{ cert.issuer }}</span>
                  <span class="text-[11px] font-medium text-slate-400 shrink-0">{{ cert.issued }}</span>
                </div>
                <h3 class="text-base font-semibold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                  {{ cert.title }}
                </h3>
                <p v-if="cert.credentialId" class="text-[11px] font-mono text-slate-400 mt-1 truncate">
                  ID: {{ cert.credentialId }}
                </p>

                <!-- Skill Badges -->
                <div v-if="cert.skills?.length" class="flex flex-wrap gap-1.5 mt-3">
                  <span
                    v-for="skill in cert.skills"
                    :key="skill"
                    class="px-2 py-0.5 bg-white border border-slate-200/90 rounded-md text-[11px] font-medium text-slate-600"
                  >
                    {{ skill }}
                  </span>
                </div>
              </div>

              <div class="mt-4 pt-3 border-t border-slate-200/70 flex items-center justify-between text-xs font-medium text-slate-500 group-hover:text-slate-900">
                <span>{{ cert.validUntil ? `Valid until ${cert.validUntil}` : cert.category }}</span>
                <span class="inline-flex items-center gap-1">
                  <span>Inspect</span>
                  <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M7 17L17 7M7 7h10v10" />
                  </svg>
                </span>
              </div>
            </div>
          </article>
        </div>

      </div>
    </section>

    <!-- ═══════════════════════════════════════════
         05 · CONTACT (Deep Navy Architectural Anchor)
    ═══════════════════════════════════════════ -->
    <section id="contact" class="scroll-mt-20 py-20 sm:py-28">
      <div class="max-w-6xl mx-auto px-5 sm:px-8">
        <div class="reveal bg-[#0F172A] text-white rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-xl">
          <div class="absolute -right-24 -top-24 w-80 h-80 bg-blue-600/25 rounded-full blur-3xl pointer-events-none"></div>
          <div class="absolute -left-24 -bottom-24 w-72 h-72 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none"></div>

          <div class="relative grid lg:grid-cols-12 gap-10 items-center">
            <div class="lg:col-span-6">
              <span class="text-xs font-semibold uppercase tracking-widest text-blue-400">05 · Contact</span>
              <h2 class="font-display text-3xl sm:text-4xl font-semibold tracking-tight mt-2 mb-4">
                Let’s build something meaningful together.
              </h2>
              <p class="text-sm sm:text-base text-slate-300 leading-relaxed mb-8 max-w-md">
                Have a web project, creative collaboration, or opportunity in mind? Reach out directly via email or connect on my social channels.
              </p>

              <div class="flex flex-wrap items-center gap-3">
                <a
                  href="mailto:dederayival19@gmail.com"
                  class="px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-colors inline-flex items-center gap-2 shadow-sm"
                >
                  <Icon icon="mdi:email-outline" class="text-lg" />
                  <span>Send an Email</span>
                </a>
                <button
                  @click="copyEmail"
                  class="px-5 py-3 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white text-sm font-medium transition-colors inline-flex items-center gap-2"
                >
                  <span>{{ copied ? 'Email Copied' : 'Copy Email' }}</span>
                  <svg v-if="copied" class="w-4 h-4 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </button>
              </div>
            </div>

            <!-- Social Grid -->
            <div class="lg:col-span-6 grid sm:grid-cols-2 gap-3">
              <a
                v-for="social in socials"
                :key="social.label"
                :href="social.href"
                target="_blank"
                rel="noopener"
                class="p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all flex items-center justify-between group"
              >
                <div class="flex items-center gap-3 min-w-0">
                  <div class="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <Icon :icon="social.icon" class="text-lg text-white" />
                  </div>
                  <div class="min-w-0">
                    <div class="text-sm font-medium text-white">{{ social.label }}</div>
                    <div class="text-xs text-slate-400 truncate">{{ social.handle }}</div>
                  </div>
                </div>
                <svg class="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M7 17L17 7M7 7h10v10" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'
import Lenis from '@studio-freight/lenis'
import { Icon } from '@iconify/vue'
import {
  profile,
  heroStats,
  heroSkills,
  techStack,
  roles,
  education,
  projects,
  creativeContents,
  certifications,
  socials,
} from '~/data/portfolio'

const isAvaToggled = ref(false)
const activeCert = ref(null)
const statsRef = ref(null)
const copied = ref(false)

const spotlightProject = computed(() => projects[0] || null)
const secondaryProjects = computed(() => projects.slice(1, 4))

const featuredContent = computed(() => creativeContents.slice(0, 3))
const featuredCerts = computed(() => certifications.slice(0, 4))

const animatedStats = ref(heroStats.map((s) => ({ ...s, displayed: 0 })))

function animateCounter(stat, duration = 1200) {
  const start = performance.now()
  function update(now) {
    const progress = Math.min((now - start) / duration, 1)
    stat.displayed = Math.floor(progress * stat.target)
    if (progress < 1) requestAnimationFrame(update)
    else stat.displayed = stat.target
  }
  requestAnimationFrame(update)
}

function openCert(cert) {
  activeCert.value = cert
}
function closeCert() {
  activeCert.value = null
}

async function copyEmail() {
  try {
    await navigator.clipboard.writeText('dederayival19@gmail.com')
    copied.value = true
    setTimeout(() => (copied.value = false), 2200)
  } catch {
    window.location.href = 'mailto:dederayival19@gmail.com'
  }
}

useHead({
  title: 'Rayival Dede Saputra (Valdes) — Web Developer & Creator',
  link: [
    { rel: 'icon', type: 'image/png', href: '/ava-valdes.png' },
    { rel: 'apple-touch-icon', href: '/ava-valdes.png' },
  ],
  meta: [
    {
      name: 'description',
      content:
        'Portfolio of Rayival Dede Saputra (Valdes) — Web Developer, Roblox Developer, and Content Creator based in Tasikmalaya.',
    },
  ],
})

let lenis = null
let rafId = null

onMounted(async () => {
  lenis = new Lenis({ duration: 1.05, smoothWheel: true, smoothTouch: false })
  function raf(t) {
    lenis.raf(t)
    rafId = requestAnimationFrame(raf)
  }
  requestAnimationFrame(raf)

  await nextTick()
  setTimeout(() => {
    const ro = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('reveal-visible')
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    )
    document.querySelectorAll('.reveal').forEach((el) => ro.observe(el))

    let statsAnimated = false
    const so = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !statsAnimated) {
          statsAnimated = true
          animatedStats.value.forEach((s) => animateCounter(s))
        }
      },
      { threshold: 0.4 }
    )
    if (statsRef.value) so.observe(statsRef.value)
  }, 80)
})

onUnmounted(() => {
  if (lenis) lenis.destroy()
  if (rafId) cancelAnimationFrame(rafId)
})
</script>

<style scoped>
.font-display {
  font-family: 'Geist', sans-serif;
}
.font-sans {
  font-family: 'Inter', sans-serif;
}

.reveal {
  opacity: 0;
  transform: translateY(18px);
  transition: opacity 0.65s cubic-bezier(0.16, 1, 0.3, 1),
    transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
}
.reveal-visible {
  opacity: 1;
  transform: translateY(0);
}
.reveal-d1 { transition-delay: 0.08s; }
.reveal-d2 { transition-delay: 0.16s; }
.reveal-d3 { transition-delay: 0.24s; }
.reveal-d4 { transition-delay: 0.32s; }

.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>
<script setup>
import SectionHeading from './SectionHeading.vue'
import { course, projects } from '../data/profile.js'
</script>

<template>
  <section id="projects" class="relative py-24 md:py-32">
    <div class="mx-auto max-w-6xl px-5 md:px-8">
      <SectionHeading eyebrow="Projects" title="Selected work.">
        A few highlights, from business software to client websites.
      </SectionHeading>

      <div class="grid gap-6 md:grid-cols-2">
        <article
          v-for="(p, i) in projects"
          :key="p.name"
          v-reveal="i * 100"
          class="group flex flex-col overflow-hidden rounded-3xl bg-surface shadow-sm ring-1 ring-line transition duration-300 hover:shadow-xl hover:shadow-charcoal/10 hover:ring-2 hover:ring-accent/50"
        >
          <div class="relative aspect-[16/10] overflow-hidden border-b border-line" :style="p.bg ? { background: p.bg } : null">
            <img
              v-if="p.image"
              :src="p.image"
              :alt="p.alt"
              loading="lazy"
              class="size-full transition duration-500 group-hover:scale-[1.03]"
              :class="p.fit === 'contain' ? 'object-contain' : 'object-cover object-top'"
            />
            <div v-else class="grid size-full place-items-center bg-gradient-to-br" :class="p.tone">
              <span class="grid size-20 place-items-center rounded-2xl bg-surface/90 text-ink shadow-lg shadow-charcoal/10">
                <svg class="size-9" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" :d="p.icon" /></svg>
              </span>
            </div>
            <span class="absolute bottom-3 left-3 rounded-full bg-charcoal/90 px-3 py-1 text-xs font-semibold text-white shadow-md backdrop-blur">{{ p.kind }}</span>
          </div>
          <div class="flex flex-1 flex-col p-7">
            <p v-if="p.org" class="text-sm text-muted">{{ p.org }}</p>
            <h3 class="mt-1 text-xl font-bold text-ink">{{ p.name }}</h3>
            <p class="mt-3 flex-1 leading-relaxed text-body">{{ p.description }}</p>
            <div class="mt-5 flex flex-wrap gap-2">
              <span v-for="tag in p.tags" :key="tag" class="rounded-full bg-chip px-3 py-1 text-xs font-medium text-body">{{ tag }}</span>
            </div>
            <a
              v-if="p.url"
              :href="p.url"
              target="_blank"
              rel="noopener"
              class="mt-6 inline-flex items-center gap-1.5 self-start font-semibold text-accent-ink transition hover:gap-2.5"
            >
              Visit {{ p.url.replace(/^https?:\/\/(www\.)?/, '') }}
              <svg class="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2"><path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M9 7h8v8" /></svg>
            </a>
          </div>
        </article>
      </div>

      <!-- where it started: deliberately small -->
      <div v-reveal class="mt-14 flex flex-col gap-6 rounded-3xl border border-dashed border-line-strong p-6 md:flex-row md:items-center">
        <div class="md:w-64 md:shrink-0">
          <p class="text-sm font-semibold text-muted">Where it started</p>
          <p class="mt-2 text-sm text-body">
            <span class="font-medium text-ink">{{ course.name }}</span> · {{ course.period }}. {{ course.note }}
          </p>
          <p class="mt-2 text-xs text-faint">Live demos have been retired since their API keys expired.</p>
        </div>
        <div class="grid flex-1 grid-cols-2 gap-4">
          <figure v-for="cp in course.projects" :key="cp.name">
            <img
              :src="cp.image"
              :alt="`Screenshot of the ${cp.name} course project`"
              loading="lazy"
              class="aspect-[16/10] w-full rounded-xl object-cover object-top opacity-80 ring-1 ring-line grayscale transition hover:opacity-100 hover:grayscale-0"
            />
            <figcaption class="mt-2 text-xs text-muted">
              <span class="font-medium text-ink">{{ cp.name }}</span> · {{ cp.blurb }}
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  </section>
</template>

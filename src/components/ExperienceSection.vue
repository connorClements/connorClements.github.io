<script setup>
import SectionHeading from './SectionHeading.vue'
import { experience } from '../data/profile.js'
</script>

<template>
  <section id="experience" class="relative bg-surface py-24 md:py-32">
    <div class="mx-auto max-w-6xl px-5 md:px-8">
      <SectionHeading eyebrow="Experience" title="Where I've worked.">
        Three development roles covering business software, client platforms and online shops.
      </SectionHeading>

      <ol class="relative space-y-6 md:space-y-8">
        <div class="absolute top-2 bottom-2 left-[7px] w-0.5 rounded bg-gradient-to-b from-sienna via-sandy to-transparent md:left-[calc(230px+7px)]" />

        <li
          v-for="(job, i) in experience"
          :key="job.company"
          v-reveal="i * 60"
          class="relative grid gap-3 pl-10 md:grid-cols-[230px_1fr] md:gap-10 md:pl-0"
        >
          <div class="md:pt-7 md:pr-10 md:text-right">
            <p class="font-semibold whitespace-nowrap text-ink">{{ job.period }}</p>
            <p class="mt-0.5 text-sm text-muted">{{ job.location }}</p>
          </div>

          <span
            class="absolute top-1.5 left-0 size-4 rounded-full border-4 md:top-8 md:left-[230px]"
            :class="job.current ? 'border-sienna bg-surface' : 'border-sandy bg-surface'"
          />

          <article class="rounded-2xl bg-surface-2 p-6 ring-1 ring-line transition duration-300 hover:bg-surface hover:shadow-xl hover:shadow-charcoal/5 md:ml-8 md:p-8">
            <header class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <div>
                <h3 class="text-xl font-bold text-ink">{{ job.company }}</h3>
                <p class="font-medium text-accent-ink">{{ job.role }}</p>
              </div>
              <span v-if="job.current" class="rounded-full bg-sienna/15 px-3 py-1 text-xs font-semibold text-[#a85a00] dark:text-saffron">Current role</span>
            </header>

            <ul class="mt-5 space-y-3">
              <li v-for="point in job.points" :key="point" class="flex gap-3 text-body">
                <svg class="mt-1 size-4 shrink-0 text-accent" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-8 8a1 1 0 01-1.4 0l-4-4a1 1 0 111.4-1.4L8 12.6l7.3-7.3a1 1 0 011.4 0z" clip-rule="evenodd" /></svg>
                <span>{{ point }}</span>
              </li>
            </ul>

            <div v-if="job.award" class="mt-6 flex items-center gap-3 rounded-xl bg-saffron/15 p-4 text-sm font-medium text-ink ring-1 ring-saffron/40">
              <svg class="size-5 shrink-0 text-sienna" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0V4zM17 5h3v2a3 3 0 01-3 3M7 5H4v2a3 3 0 003 3" /></svg>
              {{ job.award }}
            </div>

            <div class="mt-6 flex flex-wrap gap-2">
              <span v-for="tag in job.tags" :key="tag" class="rounded-full bg-surface px-3 py-1 text-xs font-medium text-body ring-1 ring-line">
                {{ tag }}
              </span>
            </div>
          </article>
        </li>
      </ol>
    </div>
  </section>
</template>

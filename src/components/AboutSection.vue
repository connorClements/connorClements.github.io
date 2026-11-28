<script setup>
import SectionHeading from './SectionHeading.vue'
import { about, background, services } from '../data/profile.js'
</script>

<template>
  <section id="about" class="relative py-24 md:py-32">
    <div class="mx-auto max-w-6xl px-5 md:px-8">
      <div class="grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <SectionHeading eyebrow="About me" title="From the first idea to long after launch." />
          <div class="-mt-4 space-y-5 text-lg leading-relaxed text-body">
            <p v-for="(para, i) in about" :key="i" v-reveal="i * 80">{{ para }}</p>
          </div>

        </div>

        <div class="space-y-4 lg:pt-10">
          <div
            v-for="(s, i) in services"
            :key="s.title"
            v-reveal="i * 100"
            class="flex gap-5 rounded-2xl bg-surface p-6 shadow-sm ring-1 ring-line transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-charcoal/5"
          >
            <span class="grid size-12 shrink-0 place-items-center rounded-xl bg-sandy/30 text-ink">
              <svg class="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" :d="s.icon" /></svg>
            </span>
            <div>
              <h3 class="text-lg font-bold text-ink">{{ s.title }}</h3>
              <p class="mt-1 text-body">{{ s.text }}</p>
            </div>
          </div>

          <div v-reveal class="rounded-2xl border border-dashed border-line-strong p-6">
            <p class="mb-4 text-sm font-semibold text-muted">Before tech</p>
            <ul class="space-y-3">
              <li v-for="item in background" :key="item.title" class="flex gap-4 text-sm">
                <span class="w-20 shrink-0 text-faint">{{ item.period }}</span>
                <span>
                  <span class="font-medium text-ink">{{ item.title }}</span>
                  <span class="text-muted"> · {{ item.org }}</span>
                  <span v-if="item.detail" class="mt-0.5 block text-muted">{{ item.detail }}</span>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

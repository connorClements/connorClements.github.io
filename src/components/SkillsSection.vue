<script setup>
import SectionHeading from './SectionHeading.vue'
import { skills } from '../data/profile.js'

const accents = ['bg-sandy/30', 'bg-accent/20', 'bg-saffron/25', 'bg-sienna/15']
</script>

<template>
  <section id="skills" class="relative bg-surface py-24 md:py-32">
    <div class="mx-auto max-w-6xl px-5 md:px-8">
      <SectionHeading eyebrow="Skills" title="What I work with." />

      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div v-for="(g, i) in skills" :key="g.group" v-reveal="i * 80" class="rounded-2xl bg-surface-2 p-6 ring-1 ring-line">
          <span class="mb-4 block h-1.5 w-10 rounded-full" :class="accents[i % accents.length]" />
          <h3 class="text-lg font-bold text-ink">{{ g.group }}</h3>
          <p class="mt-1 text-sm text-muted">{{ g.blurb }}</p>
          <ul class="mt-5 flex flex-wrap gap-2">
            <li v-for="item in g.items" :key="item" class="rounded-full bg-surface px-3 py-1.5 text-sm text-body ring-1 ring-line">
              {{ item }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

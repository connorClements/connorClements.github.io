<script setup>
import { profile, stats } from '../data/profile.js'
</script>

<template>
  <section id="top" class="relative isolate pt-32 pb-20 md:pt-40 md:pb-28">
    <div class="absolute -top-40 -left-40 -z-10 h-[34rem] w-[34rem] rounded-full bg-sandy/40 blur-[120px] dark:bg-accent/25" />
    <div class="absolute top-20 -right-40 -z-10 h-96 w-96 rounded-full bg-saffron/25 blur-[110px] dark:bg-sienna/15" />

    <div class="mx-auto grid max-w-6xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
      <div class="min-w-0">
        <p v-reveal class="mb-6 inline-flex items-center gap-2 rounded-full bg-surface px-4 py-1.5 text-sm font-medium text-body shadow-sm ring-1 ring-line">
          <span class="size-2 rounded-full bg-sienna" />
          {{ profile.role }} · {{ profile.location }}
        </p>

        <h1 v-reveal="80" class="text-4xl leading-[1.08] font-extrabold tracking-tight text-ink sm:text-6xl lg:text-[4.25rem]">
          I build websites and web apps that businesses <span class="text-gradient">rely on.</span>
        </h1>

        <p v-reveal="160" class="mt-6 max-w-xl text-lg leading-relaxed text-body">
          Hi, I'm Connor. I design, build and look after online platforms, from business software to online shops,
          and keep them running smoothly once they're live.
        </p>

        <div v-reveal="240" class="mt-9 flex flex-wrap gap-3">
          <a
            href="#contact"
            class="group inline-flex items-center gap-2 rounded-full bg-saffron px-7 py-3.5 font-semibold text-charcoal shadow-lg shadow-saffron/40 transition hover:-translate-y-0.5 hover:bg-sandy"
          >
            Work with me
            <span class="transition group-hover:translate-x-0.5">→</span>
          </a>
          <a
            href="#experience"
            class="inline-flex items-center gap-2 rounded-full bg-surface px-7 py-3.5 font-semibold text-ink shadow-sm ring-1 ring-line transition hover:ring-line-strong"
          >
            See my experience
          </a>
        </div>

        <dl v-reveal="320" class="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-line pt-8">
          <div v-for="s in stats" :key="s.label">
            <dt class="sr-only">{{ s.label }}</dt>
            <dd class="text-3xl font-extrabold text-ink md:text-4xl">{{ s.value }}</dd>
            <dd class="mt-1 text-xs leading-snug text-muted md:text-sm">{{ s.label }}</dd>
          </div>
        </dl>
      </div>

      <!-- portrait -->
      <div v-reveal="200" class="relative mx-auto w-full max-w-sm min-w-0 lg:max-w-none">
        <div class="absolute inset-4 -z-10 translate-x-5 translate-y-5 rounded-[2rem] bg-gradient-to-br from-sandy to-accent" />
        <img
          src="/img/profile.jpg"
          :alt="`Portrait of ${profile.name}`"
          class="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-2xl shadow-charcoal/20"
          width="834"
          height="951"
        />
        <div class="absolute -bottom-5 -left-4 flex items-center gap-3 rounded-2xl bg-surface p-3 pr-5 shadow-xl shadow-charcoal/10 ring-1 ring-line sm:-left-8">
          <span class="grid size-10 place-items-center rounded-xl bg-saffron/25 text-sienna">
            <svg class="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0V4zM17 5h3v2a3 3 0 01-3 3M7 5H4v2a3 3 0 003 3" /></svg>
          </span>
          <span class="text-sm leading-tight">
            <span class="block font-semibold text-ink">Award-winning team</span>
            <span class="text-muted">New Business of the Year 2024</span>
          </span>
        </div>
        <div class="absolute -top-4 right-3 flex items-center gap-2 rounded-full bg-charcoal px-4 py-2 text-sm font-medium text-white shadow-lg dark:ring-1 dark:ring-sandy/30 sm:-right-6">
          <span class="relative flex size-2">
            <span class="absolute inline-flex size-full animate-ping rounded-full bg-saffron opacity-75" />
            <span class="relative inline-flex size-2 rounded-full bg-saffron" />
          </span>
          Currently at {{ profile.current }}
        </div>
      </div>
    </div>
  </section>
</template>

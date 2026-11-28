<script setup>
import { profile } from '../data/profile.js'
const year = new Date().getFullYear()
</script>

<template>
  <footer>
    <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted sm:flex-row md:px-8">
      <p>© {{ year }} {{ profile.name }}</p>
      <div class="flex items-center gap-6">
        <a :href="profile.linkedin" target="_blank" rel="noopener" class="transition hover:text-ink">LinkedIn</a>
        <a :href="profile.github" target="_blank" rel="noopener" class="transition hover:text-ink">GitHub</a>
        <a href="#top" class="transition hover:text-ink">Back to top ↑</a>
      </div>
    </div>
  </footer>
</template>

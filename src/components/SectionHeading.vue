<script setup>
defineProps({
  eyebrow: { type: String, required: true },
  title: { type: String, required: true },
})
</script>

<template>
  <div v-reveal class="mb-12 max-w-2xl md:mb-16">
    <p class="mb-3 text-sm font-semibold tracking-wide text-accent-ink uppercase">{{ eyebrow }}</p>
    <h2 class="text-3xl font-bold tracking-tight text-ink md:text-5xl">{{ title }}</h2>
    <p v-if="$slots.default" class="mt-4 text-lg text-body"><slot /></p>
  </div>
</template>

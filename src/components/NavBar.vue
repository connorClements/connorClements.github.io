<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import ThemeToggle from './ThemeToggle.vue'

const links = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
]

const scrolled = ref(false)
const open = ref(false)
const onScroll = () => (scrolled.value = window.scrollY > 12)

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 transition-all duration-300"
    :class="scrolled || open ? 'border-b border-line bg-surface/85 backdrop-blur-xl' : 'border-b border-transparent'"
  >
    <nav class="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
      <a href="#top" class="flex items-center gap-2.5 font-bold text-ink" @click="open = false">
        <span class="grid size-8 place-items-center rounded-lg bg-charcoal text-sm font-extrabold text-saffron dark:ring-1 dark:ring-sandy/30">CC</span>
        Connor Clements
      </a>

      <ul class="hidden items-center gap-8 md:flex">
        <li v-for="link in links" :key="link.href">
          <a :href="link.href" class="text-sm font-medium text-body transition hover:text-ink">{{ link.label }}</a>
        </li>
      </ul>

      <div class="flex items-center gap-3">
      <ThemeToggle />
      <a
        href="#contact"
        class="hidden rounded-full bg-charcoal px-5 py-2 text-sm font-semibold text-white transition dark:bg-sandy dark:text-charcoal hover:bg-saffron hover:text-charcoal md:inline-flex"
      >
        Get in touch
      </a>

      <button
        type="button"
        class="-mr-2 grid size-10 place-items-center rounded-lg text-ink md:hidden"
        :aria-expanded="open"
        aria-label="Toggle menu"
        @click="open = !open"
      >
        <svg class="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
          <path v-if="!open" stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" />
          <path v-else stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
      </div>
    </nav>

    <Transition
      enter-from-class="opacity-0 -translate-y-2"
      enter-active-class="transition duration-200"
      leave-to-class="opacity-0 -translate-y-2"
      leave-active-class="transition duration-150"
    >
      <div v-if="open" class="border-t border-line px-5 pb-6 md:hidden">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          class="block border-b border-line py-4 font-medium text-body"
          @click="open = false"
        >
          {{ link.label }}
        </a>
        <a
          href="#contact"
          class="mt-5 block rounded-full bg-charcoal py-3 text-center font-semibold text-white dark:bg-sandy dark:text-charcoal"
          @click="open = false"
        >
          Get in touch
        </a>
      </div>
    </Transition>
  </header>
</template>

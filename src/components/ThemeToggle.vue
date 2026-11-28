<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const dark = ref(false)
const media = window.matchMedia('(prefers-color-scheme: dark)')

function apply(value) {
  dark.value = value
  document.documentElement.classList.toggle('dark', value)
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', value ? '#132a32' : '#faf8f5')
}

function toggle() {
  apply(!dark.value)
  try {
    localStorage.setItem('theme', dark.value ? 'dark' : 'light')
  } catch {}
}

// Follow the OS setting until the visitor picks a theme themselves.
function onSystemChange(e) {
  let saved = null
  try {
    saved = localStorage.getItem('theme')
  } catch {}
  if (!saved) apply(e.matches)
}

onMounted(() => {
  dark.value = document.documentElement.classList.contains('dark')
  media.addEventListener('change', onSystemChange)
})
onBeforeUnmount(() => media.removeEventListener('change', onSystemChange))
</script>

<template>
  <button
    type="button"
    class="relative grid size-10 place-items-center rounded-full text-ink ring-1 ring-line transition hover:bg-chip"
    :aria-label="dark ? 'Switch to light mode' : 'Switch to dark mode'"
    :title="dark ? 'Light mode' : 'Dark mode'"
    @click="toggle"
  >
    <Transition
      mode="out-in"
      enter-from-class="opacity-0 rotate-90 scale-50"
      enter-active-class="transition duration-200"
      leave-to-class="opacity-0 -rotate-90 scale-50"
      leave-active-class="transition duration-150"
    >
      <svg v-if="dark" key="sun" class="size-5 text-saffron" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="4" />
        <path stroke-linecap="round" d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      <svg v-else key="moon" class="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
        <path stroke-linecap="round" stroke-linejoin="round" d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" />
      </svg>
    </Transition>
  </button>
</template>

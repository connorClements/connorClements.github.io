<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { profile } from '../data/profile.js'

// Set VITE_FORMSPREE_ID (e.g. "xyzabcd") at build time to send via Formspree.
// Without it, the form falls back to opening a pre-filled email.
const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID
const MAX = 2000

const services = [
  { id: 'build', label: 'New build', icon: 'M12 5v14M5 12h14' },
  { id: 'platform', label: 'Existing platform', icon: 'M4 6h16M4 12h16M4 18h10' },
  { id: 'api', label: 'API / integration', icon: 'M8 9l-4 3 4 3M16 9l4 3-4 3M13.5 6l-3 12' },
  { id: 'infra', label: 'Hosting & infra', icon: 'M4 7h16v4H4zM4 13h16v4H4zM7 9h.01M7 15h.01' },
  { id: 'other', label: 'Something else', icon: 'M8 12h.01M12 12h.01M16 12h.01' },
]
const timelines = ['ASAP', 'Next 1–3 months', 'Just exploring']

const blank = () => ({ services: [], timeline: 'Just exploring', name: '', email: '', message: '', _gotcha: '' })
const form = reactive(blank())
const touched = reactive({ services: false, name: false, email: false, message: false })
const status = ref('idle') // idle | sending | sent | error

const errors = computed(() => ({
  services: form.services.length ? '' : 'Pick at least one',
  name: form.name.trim() ? '' : 'Tell me who you are',
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) ? '' : 'A valid email so I can reply',
  message: form.message.trim().length >= 20 ? '' : 'A little more detail (20+ characters)',
}))
const valid = computed(() => !Object.values(errors.value).some(Boolean))
const progress = computed(() => {
  const done = Object.values(errors.value).filter((e) => !e).length
  return Math.round((done / 4) * 100)
})
const serviceLabels = computed(() =>
  services.filter((s) => form.services.includes(s.id)).map((s) => s.label),
)

function toggle(id) {
  touched.services = true
  const i = form.services.indexOf(id)
  i === -1 ? form.services.push(id) : form.services.splice(i, 1)
}

async function submit() {
  Object.keys(touched).forEach((k) => (touched[k] = true))
  if (!valid.value || status.value === 'sending') return
  if (form._gotcha) return // bot

  const topic = serviceLabels.value.join(', ')
  const payload = {
    name: form.name.trim(),
    email: form.email.trim(),
    services: topic,
    timeline: form.timeline || 'Not specified',
    message: form.message.trim(),
  }

  if (!FORMSPREE_ID) {
    const subject = encodeURIComponent(`[${topic}] from ${payload.name}`)
    const body = encodeURIComponent(
      `${payload.message}\n\nTimeline: ${payload.timeline}\n\n${payload.name}\n${payload.email}`,
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    status.value = 'sent'
    return
  }

  status.value = 'sending'
  try {
    const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...payload, _replyto: payload.email, _subject: `[${topic}] New enquiry from ${payload.name}` }),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    status.value = 'sent'
  } catch {
    status.value = 'error'
  }
}

function reset() {
  Object.assign(form, blank())
  Object.keys(touched).forEach((k) => (touched[k] = false))
  status.value = 'idle'
}

// Live local time in Scotland
const now = ref(new Date())
let timer
onMounted(() => (timer = setInterval(() => (now.value = new Date()), 30_000)))
onBeforeUnmount(() => clearInterval(timer))
const localTime = computed(() =>
  new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/London', timeZoneName: 'short' }).format(now.value),
)

const field = (bad) => [
  'peer w-full rounded-xl border-2 bg-surface-2 px-4 pt-6 pb-2 text-ink placeholder-transparent outline-none transition',
  'focus:border-accent focus:bg-surface focus:ring-4 focus:ring-sandy/30',
  bad ? 'border-rose-300 bg-rose-500/5' : 'border-transparent hover:border-line',
]
const label =
  'pointer-events-none absolute top-2 left-4 text-xs font-medium text-muted transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:font-normal peer-focus:top-2 peer-focus:text-xs peer-focus:font-medium peer-focus:text-accent-ink'
</script>

<template>
  <section id="contact" class="px-3 pt-16 pb-3 md:px-5 md:pt-24 md:pb-5">
    <div class="relative isolate overflow-hidden rounded-[2rem] bg-charcoal dark:ring-1 dark:ring-sandy/15 dark:ring-1 dark:ring-sandy/15 px-5 py-20 md:rounded-[2.5rem] md:px-8 md:py-28">
      <!-- backdrop -->
      <div class="absolute -top-32 -left-24 -z-10 h-[28rem] w-[28rem] rounded-full bg-accent/40 blur-[120px]" />
      <div class="absolute -right-20 -bottom-40 -z-10 h-[30rem] w-[30rem] rounded-full bg-sienna/25 blur-[130px]" />
      <div class="absolute inset-0 -z-10 [background-image:radial-gradient(rgb(142_202_230/0.18)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />

      <div class="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <!-- left: pitch + direct links -->
        <div v-reveal class="lg:pt-4">
          <p class="mb-4 text-sm font-semibold tracking-wide text-saffron uppercase">Contact</p>
          <h2 class="text-4xl leading-[1.05] font-extrabold tracking-tight text-white md:text-6xl">
            Got something <span class="text-gradient">worth building?</span>
          </h2>
          <p class="mt-6 max-w-md text-lg leading-relaxed text-white/75">
            New product, an existing platform that needs some love, or an API that has to talk to something else.
            Tell me about it and I'll get back to you.
          </p>

          <div class="mt-10 space-y-3">
            <a
              :href="`mailto:${profile.email}`"
              class="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur transition hover:border-saffron/50 hover:bg-white/10"
            >
              <span class="grid size-11 shrink-0 place-items-center rounded-xl bg-saffron text-charcoal">
                <svg class="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 7l9 6 9-6M5 5h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z" /></svg>
              </span>
              <span class="min-w-0 flex-1">
                <span class="block text-xs text-white/75">Prefer email?</span>
                <span class="block truncate font-medium text-white">{{ profile.email }}</span>
              </span>
              <span class="text-white/50 transition group-hover:translate-x-1 group-hover:text-saffron">→</span>
            </a>
            <a
              :href="profile.linkedin"
              target="_blank"
              rel="noopener"
              class="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur transition hover:border-saffron/50 hover:bg-white/10"
            >
              <span class="grid size-11 shrink-0 place-items-center rounded-xl bg-accent text-white">
                <svg class="size-5" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.6 8.65 21 11.2 21 14.5V21h-4v-5.8c0-1.4-.03-3.2-1.95-3.2-1.95 0-2.25 1.52-2.25 3.1V21H9z" /></svg>
              </span>
              <span class="min-w-0 flex-1">
                <span class="block text-xs text-white/75">Connect on LinkedIn</span>
                <span class="block font-medium text-white">connor-clements-dev</span>
              </span>
              <span class="text-white/50 transition group-hover:translate-x-1 group-hover:text-saffron">→</span>
            </a>
          </div>

          <div class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/75">
            <span class="inline-flex items-center gap-2">
              <span class="relative flex size-2">
                <span class="absolute inline-flex size-full animate-ping rounded-full bg-saffron opacity-70" />
                <span class="relative inline-flex size-2 rounded-full bg-saffron" />
              </span>
              {{ profile.location }}
            </span>
            <span>Local time {{ localTime }}</span>
          </div>
        </div>

        <!-- right: form card -->
        <div v-reveal="120" class="relative">
          <div class="relative overflow-hidden rounded-3xl bg-surface shadow-2xl shadow-black/30">
            <!-- progress -->
            <div class="h-1.5 bg-chip">
              <div
                class="h-full bg-gradient-to-r from-sienna to-sandy transition-[width] duration-500 ease-out"
                :style="{ width: status === 'sent' ? '100%' : `${progress}%` }"
              />
            </div>

            <Transition
              mode="out-in"
              enter-from-class="opacity-0 translate-y-3"
              enter-active-class="transition duration-300"
              leave-to-class="opacity-0"
              leave-active-class="transition duration-150"
            >
              <!-- success -->
              <div v-if="status === 'sent'" key="sent" class="flex min-h-[560px] flex-col items-center justify-center px-8 py-12 text-center">
                <div class="relative">
                  <span class="absolute inset-0 animate-ping rounded-full bg-saffron/40" />
                  <div class="relative grid size-20 place-items-center rounded-full bg-gradient-to-br from-sienna to-sandy text-charcoal shadow-lg shadow-sienna/30">
                    <svg class="size-9" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" /></svg>
                  </div>
                </div>
                <h3 class="mt-8 text-3xl font-bold text-ink">Thanks, {{ form.name.trim().split(' ')[0] }}!</h3>
                <p class="mt-3 max-w-sm text-body">
                  {{ FORMSPREE_ID ? 'Your message is in my inbox.' : 'Your email app should have opened with everything filled in.' }}
                  I'll be in touch at <span class="font-medium text-ink">{{ form.email }}</span>.
                </p>
                <div class="mt-6 flex flex-wrap justify-center gap-2">
                  <span v-for="s in serviceLabels" :key="s" class="rounded-full bg-sandy px-3 py-1 text-xs font-medium text-charcoal">{{ s }}</span>
                  <span v-if="form.timeline" class="rounded-full bg-saffron px-3 py-1 text-xs font-medium text-charcoal">{{ form.timeline }}</span>
                </div>
                <button type="button" class="mt-10 text-sm font-semibold text-accent-ink hover:underline" @click="reset">← send another</button>
              </div>

              <!-- form -->
              <form
                v-else
                key="form"
                novalidate
                class="space-y-8 p-6 md:p-9"
                @submit.prevent="submit"
                @keydown.meta.enter.prevent="submit"
                @keydown.ctrl.enter.prevent="submit"
              >
                <!-- 01 services -->
                <fieldset>
                  <legend class="mb-3 flex w-full items-baseline justify-between">
                    <span class="font-semibold text-ink"><span class="mr-2 text-xs font-bold text-sienna">01</span>What do you need?</span>
                    <span class="text-xs text-faint">pick any</span>
                  </legend>
                  <div class="flex flex-wrap gap-2">
                    <button
                      v-for="s in services"
                      :key="s.id"
                      type="button"
                      :aria-pressed="form.services.includes(s.id)"
                      class="inline-flex items-center gap-2 rounded-full border-2 px-4 py-2 text-sm font-medium transition focus-visible:ring-4 focus-visible:ring-sandy/40 focus-visible:outline-none"
                      :class="form.services.includes(s.id)
                        ? 'border-charcoal bg-charcoal text-white shadow-md shadow-charcoal/20 dark:border-sandy dark:bg-sandy dark:text-charcoal'
                        : 'border-line text-body hover:border-accent hover:text-ink'"
                      @click="toggle(s.id)"
                    >
                      <svg class="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" :d="s.icon" /></svg>
                      {{ s.label }}
                    </button>
                  </div>
                  <p v-if="touched.services && errors.services" class="mt-2 text-xs text-rose-600">{{ errors.services }}</p>
                </fieldset>

                <!-- 02 timeline -->
                <fieldset>
                  <legend class="mb-3 flex w-full items-baseline justify-between">
                    <span class="font-semibold text-ink"><span class="mr-2 text-xs font-bold text-sienna">02</span>Timeline</span>
                  </legend>
                  <div class="grid grid-cols-3 gap-1 rounded-xl bg-chip p-1">
                    <button
                      v-for="t in timelines"
                      :key="t"
                      type="button"
                      :aria-pressed="form.timeline === t"
                      class="rounded-lg px-2 py-2.5 text-xs font-medium transition sm:text-sm"
                      :class="form.timeline === t ? 'bg-surface text-ink shadow-sm' : 'text-muted hover:text-ink'"
                      @click="form.timeline = t"
                    >
                      {{ t }}
                    </button>
                  </div>
                </fieldset>

                <!-- 03 about you -->
                <fieldset>
                  <legend class="mb-3 font-semibold text-ink"><span class="mr-2 text-xs font-bold text-sienna">03</span>About you</legend>
                  <div class="grid gap-3 sm:grid-cols-2">
                    <div>
                      <div class="relative">
                        <input id="c-name" v-model="form.name" type="text" autocomplete="name" placeholder="Name" :class="field(touched.name && errors.name)" @blur="touched.name = true" />
                        <label for="c-name" :class="label">Your name</label>
                      </div>
                      <p v-if="touched.name && errors.name" class="mt-1.5 text-xs text-rose-600">{{ errors.name }}</p>
                    </div>
                    <div>
                      <div class="relative">
                        <input id="c-email" v-model="form.email" type="email" autocomplete="email" placeholder="Email" :class="field(touched.email && errors.email)" @blur="touched.email = true" />
                        <label for="c-email" :class="label">Email address</label>
                      </div>
                      <p v-if="touched.email && errors.email" class="mt-1.5 text-xs text-rose-600">{{ errors.email }}</p>
                    </div>
                  </div>
                </fieldset>

                <!-- 04 details -->
                <fieldset>
                  <legend class="mb-3 font-semibold text-ink"><span class="mr-2 text-xs font-bold text-sienna">04</span>The details</legend>
                  <div class="relative">
                    <textarea
                      id="c-message"
                      v-model="form.message"
                      rows="5"
                      :maxlength="MAX"
                      placeholder="Message"
                      :class="[field(touched.message && errors.message), 'resize-none pb-7']"
                      @blur="touched.message = true"
                    />
                    <label for="c-message" :class="label">What are you building? Where are you stuck?</label>
                    <span class="pointer-events-none absolute right-4 bottom-2.5 text-[11px] text-faint">{{ form.message.length }}/{{ MAX }}</span>
                  </div>
                  <p v-if="touched.message && errors.message" class="mt-1.5 text-xs text-rose-600">{{ errors.message }}</p>
                </fieldset>

                <!-- honeypot -->
                <input v-model="form._gotcha" type="text" name="_gotcha" tabindex="-1" autocomplete="off" class="hidden" aria-hidden="true" />

                <p v-if="status === 'error'" class="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
                  Something went wrong sending that. Please try again, or email me at
                  <a :href="`mailto:${profile.email}`" class="font-medium underline">{{ profile.email }}</a>.
                </p>

                <div class="flex flex-col-reverse items-center gap-4 border-t border-line pt-6 sm:flex-row sm:justify-between">
                  <p class="text-xs text-faint">I'll only use your details to reply to you.</p>
                  <button
                    type="submit"
                    :disabled="status === 'sending'"
                    class="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-saffron px-8 py-4 font-semibold text-charcoal shadow-lg shadow-saffron/30 transition hover:-translate-y-0.5 hover:bg-sandy hover:shadow-xl hover:shadow-sandy/40 disabled:translate-y-0 disabled:opacity-70 sm:w-auto"
                  >
                    <span class="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition duration-700 group-hover:translate-x-full" />
                    <svg v-if="status === 'sending'" class="relative size-5 animate-spin" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity=".25" stroke-width="3" /><path d="M21 12a9 9 0 00-9-9" stroke="currentColor" stroke-width="3" stroke-linecap="round" /></svg>
                    <span class="relative">{{ status === 'sending' ? 'Sending…' : 'Send message' }}</span>
                    <svg v-if="status !== 'sending'" class="relative size-4 transition group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </button>
                </div>
              </form>
            </Transition>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

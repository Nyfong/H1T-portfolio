<script setup>
import { ref } from 'vue'
import NavBar from "./NavBar.vue"
import Footer from './Footer.vue'

const form = ref({ name: '', email: '', message: '' })
const status = ref('idle') // idle | sending | sent

const channels = [
  { label: 'EMAIL', value: 'team@h1t.gg', href: 'mailto:team@h1t.gg' },
  { label: 'DISCORD', value: 'discord.gg/h1t-arena', href: 'https://discord.gg/h1t-arena' },
  { label: 'X / TWITTER', value: '@h1t_ctf', href: 'https://x.com/h1t_ctf' },
  { label: 'GITHUB', value: 'github.com/team-h1t', href: 'https://github.com/team-h1t' },
]

function submit() {
  if (!form.value.name || !form.value.email || !form.value.message) return
  status.value = 'sending'
  setTimeout(() => {
    status.value = 'sent'
  }, 900)
}
</script>

<template>
  <div class="cyber-arena min-h-screen bg-[#0A0E12] text-[#E4E9EF] antialiased">

    <NavBar active="contact" />

    <!-- HERO -->
    <section class="relative overflow-hidden border-b border-white/10">
      <div class="scan-grid pointer-events-none absolute inset-0 opacity-[0.15]"></div>
      <div class="relative mx-auto max-w-6xl px-6 py-20 md:py-24">
        <p class="mb-6 font-mono text-xs tracking-[0.3em] text-[#6B7785]">
          OPEN A CHANNEL
        </p>
        <h1 class="max-w-2xl font-mono text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
          CONTACT<span class="text-[#FFB000]">_</span>H1T
        </h1>
        <p class="mt-6 max-w-xl leading-relaxed text-[#9AA4B0]">
          Sponsors, press, fellow teams, and anyone tracking the reserve seat —
          reach the team directly. We read every message before the next stage
          starts.
        </p>

        <div class="mt-8 inline-flex items-center gap-3 rounded-md border border-white/10 bg-[#12181F] px-4 py-3">
          <span class="badge-pulse h-2 w-2 rounded-full bg-[#38BDF8]"></span>
          <span class="font-mono text-xs tracking-widest text-[#38BDF8]">CHANNEL OPEN · AVG RESPONSE 24H</span>
        </div>
      </div>
    </section>

    <!-- CHANNELS + FORM -->
    <section id="channel" class="border-b border-white/10">
      <div class="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-16 md:grid-cols-5 md:py-20">

        <!-- Channels list -->
        <div class="md:col-span-2">
          <p class="font-mono text-xs tracking-[0.3em] text-[#FFB000]">DIRECT CHANNELS</p>
          <div class="mt-6 space-y-px overflow-hidden rounded-md border border-white/10 bg-white/10">
            <a
              v-for="c in channels"
              :key="c.label"
              :href="c.href"
              target="_blank"
              rel="noopener"
              class="group flex items-center justify-between bg-[#12181F] px-5 py-4 transition hover:bg-[#171E27]"
            >
              <span class="font-mono text-xs tracking-widest text-[#6B7785]">{{ c.label }}</span>
              <span class="font-mono text-sm text-[#E4E9EF] group-hover:text-[#FFB000]">{{ c.value }}</span>
            </a>
          </div>

          <div class="mt-8 rounded-md border border-white/10 bg-[#12181F] p-5">
            <p class="font-mono text-xs tracking-widest text-[#6B7785]">COMPETITION HQ</p>
            <p class="mt-2 text-sm leading-relaxed text-[#9AA4B0]">
              National Cybersecurity Competition Center<br />
              Finals venue announced after semifinals conclude.
            </p>
          </div>
        </div>

        <!-- Form -->
        <div class="md:col-span-3">
          <p class="font-mono text-xs tracking-[0.3em] text-[#38BDF8]">SEND A MESSAGE</p>

          <form v-if="status !== 'sent'" class="mt-6 space-y-5" @submit.prevent="submit">
            <div>
              <label class="font-mono text-xs tracking-widest text-[#6B7785]">NAME</label>
              <input
                v-model="form.name"
                type="text"
                placeholder="Your name"
                class="mt-2 w-full rounded-sm border border-white/10 bg-[#12181F] px-4 py-3 text-sm text-[#E4E9EF] placeholder:text-[#6B7785] outline-none transition focus:border-[#FFB000]/60"
              />
            </div>
            <div>
              <label class="font-mono text-xs tracking-widest text-[#6B7785]">EMAIL</label>
              <input
                v-model="form.email"
                type="email"
                placeholder="you@domain.com"
                class="mt-2 w-full rounded-sm border border-white/10 bg-[#12181F] px-4 py-3 text-sm text-[#E4E9EF] placeholder:text-[#6B7785] outline-none transition focus:border-[#FFB000]/60"
              />
            </div>
            <div>
              <label class="font-mono text-xs tracking-widest text-[#6B7785]">MESSAGE</label>
              <textarea
                v-model="form.message"
                rows="5"
                placeholder="What's this about?"
                class="mt-2 w-full resize-none rounded-sm border border-white/10 bg-[#12181F] px-4 py-3 text-sm text-[#E4E9EF] placeholder:text-[#6B7785] outline-none transition focus:border-[#FFB000]/60"
              ></textarea>
            </div>

            <button
              type="submit"
              :disabled="status === 'sending'"
              class="w-full rounded-sm border border-[#FFB000] bg-[#FFB000] px-6 py-3 font-mono text-xs font-semibold tracking-widest text-[#0A0E12] transition hover:bg-transparent hover:text-[#FFB000] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {{ status === 'sending' ? 'TRANSMITTING…' : 'TRANSMIT_MESSAGE' }}
            </button>
          </form>

          <div
            v-else
            class="mt-6 flex items-center gap-3 rounded-md border border-[#38BDF8]/40 bg-[#38BDF8]/[0.06] px-5 py-4"
          >
            <span class="h-2 w-2 rounded-full bg-[#38BDF8]"></span>
            <p class="font-mono text-xs tracking-widest text-[#38BDF8]">
              MESSAGE RECEIVED · WE'LL RESPOND WITHIN 24H
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- FOOTER -->
    <section class="mx-auto max-w-6xl px-6 py-10">
      <Footer />
    </section>

  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap');

.cyber-arena {
  font-family: 'Inter', ui-sans-serif, system-ui, sans-serif;
}
.cyber-arena .font-mono {
  font-family: 'JetBrains Mono', ui-monospace, 'SF Mono', monospace;
}

.scan-grid {
  background-image:
    linear-gradient(to right, #38BDF8 1px, transparent 1px),
    linear-gradient(to bottom, #38BDF8 1px, transparent 1px);
  background-size: 42px 42px;
  mask-image: radial-gradient(ellipse 70% 60% at 60% 0%, black 40%, transparent 100%);
}

.badge-pulse {
  animation: pulse-dot 2s ease-in-out infinite;
}

@keyframes pulse-dot {
  0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(56, 189, 248, 0.5); }
  50% { opacity: 0.6; box-shadow: 0 0 0 6px rgba(56, 189, 248, 0); }
}

@media (prefers-reduced-motion: reduce) {
  .badge-pulse {
    animation: none;
  }
}
</style>
<script setup>
import { ref } from 'vue'

defineProps({
  active: { type: String, default: 'home' }, // 'home' | 'team' | 'contact'
})

const menuOpen = ref(false)

const links = [
  { key: 'home', label: 'HOME', href: '/' },
  { key: 'team', label: 'TEAM', href: '/team' },
  { key: 'ladder', label: 'LADDER', href: '/#ladder' },
]
</script>

<template>
  <header class="sticky top-0 z-30 border-b border-white/10 bg-arena-void/90 backdrop-blur">
    <div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
      <a href="/" class="flex items-baseline gap-2 font-mono text-sm tracking-widest">
        <span class="text-arena-amber">&gt;_</span>
        <span class="font-semibold">CYBER_ARENA</span>
        <span class="text-arena-dim">/2026</span>
      </a>

      <nav class="hidden items-center gap-8 font-mono text-xs tracking-widest md:flex">
        <a
          v-for="link in links"
          :key="link.key"
          :href="link.href"
          class="transition"
          :class="active === link.key ? 'text-arena-amber' : 'text-arena-dim hover:text-arena-ink'"
        >{{ link.label }}</a>
        <a
          href="/contact"
          class="rounded-sm border px-3 py-1.5 transition"
          :class="active === 'contact'
            ? 'border-arena-amber bg-arena-amber/10 text-arena-amber'
            : 'border-arena-amber/40 text-arena-amber hover:bg-arena-amber/10'"
        >CONTACT</a>
      </nav>

      <button class="text-arena-dim md:hidden" aria-label="Toggle menu" @click="menuOpen = !menuOpen">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M3 6h18M3 12h18M3 18h18" />
        </svg>
      </button>
    </div>

    <nav v-if="menuOpen" class="flex flex-col gap-1 border-t border-white/10 px-6 py-3 font-mono text-xs tracking-widest md:hidden">
      <a
        v-for="link in links"
        :key="link.key"
        :href="link.href"
        class="py-2"
        :class="active === link.key ? 'text-arena-amber' : 'text-arena-dim'"
      >{{ link.label }}</a>
      <a href="/contact" class="py-2" :class="active === 'contact' ? 'text-arena-amber' : 'text-arena-dim'">CONTACT</a>
    </nav>
  </header>
</template>
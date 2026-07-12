<script setup>
import { computed, onMounted } from 'vue'
import NavBar from "./NavBar.vue"
import Footer from './Footer.vue'
import mptcBackupTeam from '../assets/mptc-backup-team.jpg'

const stages = [
  { id: '01', name: 'QUALIFIERS', detail: 'Online CTF · 48h · top 64 advance', status: 'cleared' },
  { id: '02', name: 'REGIONALS', detail: 'Live regional bracket · top 32 advance', status: 'cleared' },
  { id: '03', name: 'SEMIFINALS', detail: 'Attack/defense · top 12 promoted', status: 'current' },
  { id: '04', name: 'NATIONAL FINAL', detail: 'On-site · top 8 only', status: 'locked' },
]

const currentIndex = stages.findIndex((s) => s.status === 'current')
const railProgress = computed(() => `${((currentIndex + 0.5) / stages.length) * 100}%`)

const roster = [
  { callsign: 'ROOK_7', role: 'Captain / Web Exploitation' },
  { callsign: 'ASH.V', role: 'Binary Exploitation' },
  { callsign: 'NULLPTR', role: 'Forensics & Incident Response' },
  { callsign: 'CIPHER_K', role: 'Cryptography' },
  { callsign: 'GHOSTNET', role: 'OSINT & Recon' },
  { callsign: 'PIVOT_9', role: 'Network & Infrastructure' },
]

const stats = [
  { value: '108', label: 'Teams registered' },
  { value: '32', label: 'Qualifying slots' },
  { value: '8', label: 'Reserve slots' },
  { value: '48h', label: 'Longest stage' },
]

const log = [
  { time: '14:02:11', text: 'SEED TEAM DROPPED — BRACKET C, SEMIFINAL', tone: 'alert' },
  { time: '13:47:55', text: 'H1T PROMOTION ELIGIBILITY: ACTIVE', tone: 'amber' },
  { time: '12:15:03', text: 'SCOREBOARD SYNCED — 108 TEAMS TRACKED', tone: 'dim' },
]

const history = [
  {
    date: '27 June 2026',
    title: 'Qualifiers — Online CTF',
    location: 'Phnom Penh, Cambodia',
    content: 'The Ministry of Post and Telecommunications (MPTC) organized Cyber Arena 2026 with participation from 157 teams (547 competitors) from government institutions, private sector, and educational organizations. After an intense 8-hour online competition, Team H1T successfully advanced through the qualifiers and secured a reserve position.',
    image: mptcBackupTeam

  }
]

onMounted(() => {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.15 }
  )
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
})
</script>

<template>
  <div class="cyber-arena min-h-screen bg-[#0A0E12] text-[#E4E9EF] antialiased">

    <NavBar active="home" />

    <!-- HERO -->
    <section class="relative overflow-hidden border-b border-white/10">
      <div class="scan-grid pointer-events-none absolute inset-0 opacity-[0.15]"></div>
      <div class="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#38BDF8]/10 blur-3xl"></div>

      <div class="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
        <p class="mb-6 font-mono text-xs tracking-[0.3em] text-[#6B7785]">
          NATIONAL CYBERSECURITY COMPETITION · SEASON 2026
        </p>

        <h1 class="max-w-3xl font-mono text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl">
          CYBER ARENA<span class="text-[#FFB000]">_</span>2026
        </h1>

        <p class="mt-6 max-w-xl font-mono text-sm text-[#6B7785]">
          <span class="text-[#FFB000]">$</span> loading team_status
          <span class="cursor-blink text-[#FFB000]">▌</span>
        </p>

        <p class="mt-4 max-w-xl text-base leading-relaxed text-[#9AA4B0]">
          A live-fire capture-the-flag tournament run in four escalating stages.
          Team H1T is holding a reserve seat, one slot from promotion, among more
          than a hundred teams competing nationwide.
        </p>

        <!-- Status panel -->
        <div class="mt-10 inline-flex flex-col gap-4 rounded-md border border-white/10 bg-[#12181F] p-5 sm:flex-row sm:items-center sm:gap-8">
          <div class="flex items-center gap-3">
            <span class="badge-pulse h-2.5 w-2.5 rounded-full bg-[#FF4B4B]"></span>
            <div class="font-mono text-xs tracking-widest">
              <div class="text-[#6B7785]">TEAM</div>
              <div class="text-[#E4E9EF]">H1T</div>
            </div>
          </div>
          <div class="hidden h-8 w-px bg-white/10 sm:block"></div>
          <div class="font-mono text-xs tracking-widest">
            <div class="text-[#6B7785]">STATUS</div>
            <div class="text-[#FF4B4B]">RESERVE / BACKUP</div>
          </div>
          <div class="hidden h-8 w-px bg-white/10 sm:block"></div>
          <div class="font-mono text-xs tracking-widest">
            <div class="text-[#6B7785]">FIELD</div>
            <div class="text-[#E4E9EF]">108 TEAMS</div>
          </div>
        </div>

        <!-- Live log -->
        <div class="mt-4 max-w-xl rounded-md border border-white/10 bg-[#0D1218] p-4">
          <div class="flex items-center gap-2 border-b border-white/5 pb-2">
            <span class="h-1.5 w-1.5 rounded-full bg-[#38BDF8]"></span>
            <span class="font-mono text-[10px] tracking-[0.25em] text-[#6B7785]">LIVE_LOG</span>
          </div>
          <ul class="mt-2 space-y-1.5">
            <li v-for="entry in log" :key="entry.time" class="font-mono text-xs">
              <span class="text-[#6B7785]">{{ entry.time }}</span>
              <span class="ml-2" :class="{ 'text-[#FF4B4B]': entry.tone === 'alert', 'text-[#FFB000]': entry.tone === 'amber', 'text-[#6B7785]': entry.tone === 'dim' }">
                {{ entry.text }}
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- BRIEFING -->
    <section id="briefing" class="reveal border-b border-white/10">
      <div class="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <p class="font-mono text-xs tracking-[0.3em] text-[#FFB000]">WHAT WE ARE</p>
        <h2 class="mt-3 max-w-2xl text-2xl font-semibold leading-snug md:text-3xl">
          The country's largest offense/defense CTF, run in front of a live scoreboard.
        </h2>
        <p class="mt-5 max-w-2xl leading-relaxed text-[#9AA4B0]">
          Cyber Arena 2026 pits student and industry teams against a shared vulnerable
          infrastructure: web stacks, binaries, cloud misconfigurations, and forensic
          artifacts, scored in real time across four elimination stages. Team H1T
          qualified through the open bracket and currently sits as a backup entry.
        </p>

        <div class="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-white/10 bg-white/10 md:grid-cols-4">
          <div v-for="s in stats" :key="s.label" class="group bg-[#12181F] p-6 transition hover:bg-[#151C24]">
            <div class="font-mono text-2xl font-semibold text-[#E4E9EF] transition group-hover:text-[#FFB000] md:text-3xl">{{ s.value }}</div>
            <div class="mt-1 text-xs tracking-wide text-[#6B7785]">{{ s.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- LADDER -->
    <section id="ladder" class="reveal border-b border-white/10 hidden">
      <div class="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <p class="font-mono text-xs tracking-[0.3em] text-[#38BDF8]">QUALIFICATION LADDER</p>
        <h2 class="mt-3 max-w-2xl text-2xl font-semibold leading-snug md:text-3xl">
          Four stages. One seat holds H1T's spot.
        </h2>

        <div class="relative mt-10">
          <div class="absolute left-4 top-4 bottom-4 w-px bg-white/10"></div>
          <div class="absolute left-4 top-4 w-px bg-gradient-to-b from-[#38BDF8] to-[#FFB000]" :style="{ height: railProgress }"></div>

          <div class="space-y-3">
            <div v-for="stage in stages" :key="stage.id" class="relative flex items-start gap-5 sm:items-center">
              <span class="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-mono text-[11px]"
                :class="stage.status === 'locked' ? 'border-white/15 bg-[#0A0E12] text-[#6B7785]' : 'border-[#FFB000]/60 bg-[#0A0E12] text-[#FFB000]'">
                {{ stage.id }}
              </span>

              <div class="flex flex-1 flex-col gap-3 rounded-md border p-5 sm:flex-row sm:items-center sm:justify-between"
                :class="stage.status === 'current' ? 'border-[#FFB000]/50 bg-[#FFB000]/[0.06]' : 'border-white/10 bg-[#12181F]'">
                <div>
                  <div class="font-mono text-sm tracking-widest">{{ stage.name }}</div>
                  <div class="mt-1 text-xs text-[#6B7785]">{{ stage.detail }}</div>
                </div>
                <div class="flex items-center gap-2 font-mono text-xs tracking-widest">
                  <span v-if="stage.status === 'cleared'" class="text-[#38BDF8]">CLEARED</span>
                  <span v-else-if="stage.status === 'current'" class="flex items-center gap-2 text-[#FF4B4B]">
                    <span class="badge-pulse h-1.5 w-1.5 rounded-full bg-[#FF4B4B]"></span>
                    H1T · RESERVE — ON DECK
                  </span>
                  <span v-else class="text-[#6B7785]">LOCKED</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ROSTER (Simplified) -->
    <section id="roster" class="reveal border-b border-white/10">
      <div class="mx-auto max-w-6xl px-6 py-16 md:py-20">
     

        <a href="/team" class="mt-6 inline-flex items-center gap-2 font-mono text-xs tracking-widest text-[#38BDF8] hover:text-[#E4E9EF]">
          VIEW FULL TEAM PROFILE →
        </a>
      </div>
    </section>

    <!-- TEAM HISTORY -->
    <section id="history" class="reveal border-b border-white/10">
      <div class="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <p class="font-mono text-xs tracking-[0.3em] text-[#FFB000]">TEAM HISTORY</p>
        <h2 class="mt-3 max-w-2xl text-2xl font-semibold leading-snug md:text-3xl">
          H1T's journey through the national CTF tournament, Cyber Areana 2026.
        </h2>
        <p class="text-sm text-[#9AA4B0]">We will come back stronger in the next season.</p>

        <div class="mt-12 space-y-8">
         <div v-for="(entry, i) in history" :key="i" class="border-l-2 border-[#38BDF8] pl-8 relative">
            <div class="absolute -left-[5px] top-2 h-3 w-3 rounded-full border-2 border-[#38BDF8] bg-[#0A0E12]"></div>

            <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <div>
                <div class="font-mono text-sm text-[#FFB000]">{{ entry.date }}</div>
                <div class="text-xl font-semibold mt-1">{{ entry.title }}</div>
              </div>
              <div class="font-mono text-xs text-[#6B7785]">{{ entry.location }}</div>
            </div>

            <img
              v-if="entry.image"
              :src="entry.image"
              :alt="entry.title"
              class="mt-4 w-full max-w-2xl rounded-md border border-white/10 object-cover"
            />

            <p class="mt-4 text-[#9AA4B0] leading-relaxed">
              {{ entry.content }}
            </p>
          </div>
        </div>

        <p class="mt-10 text-xs text-[#6B7785] font-mono">
          More competition logs will be added as the tournament progresses.
        </p>
      </div>
    </section>

    <!-- CTA -->
    <section id="join" class="reveal mx-auto max-w-6xl px-6 py-16 md:py-20">
      <div class="flex flex-col items-start justify-between gap-8 rounded-md border border-white/10 bg-[#12181F] p-8 md:flex-row md:items-center md:p-10">
        <div>
          <p class="font-mono text-xs tracking-[0.3em] text-[#FFB000]">FOLLOW THE PUSH</p>
          <h3 class="mt-3 max-w-md text-xl font-semibold leading-snug md:text-2xl">
            Track H1T's promotion in real time as the semifinal bracket plays out.
          </h3>
        </div>
        <a href="#" class="shrink-0 rounded-sm border border-[#FFB000] bg-[#FFB000] px-6 py-3 font-mono text-xs font-semibold tracking-widest text-[#0A0E12] transition hover:bg-transparent hover:text-[#FFB000]">
          VIEW LIVE SCOREBOARD
        </a>
      </div>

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

.cursor-blink {
  display: inline-block;
  animation: blink 1s steps(1) infinite;
}

.badge-pulse {
  animation: pulse-dot 2s ease-in-out infinite;
}

.reveal {
  opacity: 0;
  transform: translateY(16px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}
.reveal.is-visible {
  opacity: 1;
  transform: translateY(0);
}

@keyframes blink {
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }
}

@keyframes pulse-dot {
  0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(255, 75, 75, 0.5); }
  50% { opacity: 0.6; box-shadow: 0 0 0 6px rgba(255, 75, 75, 0); }
}

@media (prefers-reduced-motion: reduce) {
  .cursor-blink,
  .badge-pulse {
    animation: none;
  }
  .reveal {
    opacity: 1;
    transform: none;
    transition: none;
  }
}
</style>
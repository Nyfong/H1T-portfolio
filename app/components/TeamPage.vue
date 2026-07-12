<script setup>
import NavBar from "./NavBar.vue"
import Footer from './Footer.vue'

const disciplines = [
  {
    code: 'OSINT',
    name: 'Open-Source Intelligence',
    detail: 'Mapping attack surface from public data before a single packet is sent — domains, leaked creds, org charts, metadata.',
    level: 90,
  },
  {
    code: 'WEB',
    name: 'Web Exploitation',
    detail: 'Breaking application logic: auth bypass, injection, deserialization, and chained business-logic flaws.',
    level: 95,
  },
  {
    code: 'PWN',
    name: 'Binary Exploitation',
    detail: 'Memory corruption, reverse engineering, and building working exploits against hardened binaries.',
    level: 80,
  },
  {
    code: 'CRYPTO',
    name: 'Cryptography',
    detail: 'Breaking weak implementations, side-channel analysis, and recovering keys from flawed protocols.',
    level: 75,
  },
  {
    code: 'DFIR',
    name: 'Forensics & IR',
    detail: 'Reconstructing intrusions from disk images, memory dumps, and network captures under time pressure.',
    level: 85,
  },
  {
    code: 'NET',
    name: 'Network & Infra',
    detail: 'Pivoting through segmented environments, privilege escalation, and holding footholds under active defense.',
    level: 88,
  },
]

const roster = [
  {
    callsign: 'ROOK_7',
    role: 'Captain / Web Exploitation',
    bio: 'Calls the stage strategy and leads the web track. Four seasons on H1T, three finals appearances.',
    stats: [{ k: 'CTFs', v: '31' }, { k: 'Flags', v: '412' }],
  },
  {
    callsign: 'ASH.V',
    role: 'Binary Exploitation',
    bio: 'Reverse-engineers hardened binaries under the clock. Former firmware security researcher.',
    stats: [{ k: 'CTFs', v: '22' }, { k: 'Flags', v: '298' }],
  },
  {
    callsign: 'NULLPTR',
    role: 'Forensics & Incident Response',
    bio: 'Rebuilds intrusion timelines from raw artifacts. Runs the team\'s post-round retros.',
    stats: [{ k: 'CTFs', v: '19' }, { k: 'Flags', v: '251' }],
  },
  {
    callsign: 'CIPHER_K',
    role: 'Cryptography',
    bio: 'Specializes in broken protocol implementations and side-channel recovery.',
    stats: [{ k: 'CTFs', v: '17' }, { k: 'Flags', v: '203' }],
  },
  {
    callsign: 'GHOSTNET',
    role: 'OSINT & Recon',
    bio: 'Builds the attack-surface map before round one starts. First on the team to spot a misconfigured asset.',
    stats: [{ k: 'CTFs', v: '20' }, { k: 'Flags', v: '267' }],
  },
  {
    callsign: 'PIVOT_9',
    role: 'Network & Infrastructure',
    bio: 'Holds footholds and pivots through segmented environments while defense is actively patching.',
    stats: [{ k: 'CTFs', v: '25' }, { k: 'Flags', v: '334' }],
  },
]
</script>

<template>
  <div class="cyber-arena min-h-screen bg-[#0A0E12] text-[#E4E9EF] antialiased">

    <NavBar active="team" />

    <!-- HERO -->
    <section class="relative overflow-hidden border-b border-white/10">
      <div class="scan-grid pointer-events-none absolute inset-0 opacity-[0.15]"></div>
      <div class="relative mx-auto max-w-6xl px-6 py-20 md:py-24">
        <p class="mb-6 font-mono text-xs tracking-[0.3em] text-[#6B7785]">
          TEAM PROFILE
        </p>
        <h1 class="max-w-2xl font-mono text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
          WHO WE ARE<span class="text-[#FFB000]">_</span>
        </h1>
        <p class="mt-6 max-w-xl leading-relaxed text-[#9AA4B0]">
          Six operators, one shared scoreboard. H1T formed out of a university
          research lab and has spent four seasons climbing from open bracket to
          national reserve. Every discipline on the board has an owner — no one
          plays outside their lane under the clock.
        </p>
      </div>
    </section>

    <!-- DISCIPLINES -->
    <section id="disciplines" class="border-b border-white/10">
      <div class="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <p class="font-mono text-xs tracking-[0.3em] text-[#38BDF8]">CORE DISCIPLINES</p>
        <h2 class="mt-3 max-w-2xl text-2xl font-semibold leading-snug md:text-3xl">
          Six tracks. Every round touches at least one.
        </h2>

        <div class="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          <div v-for="d in disciplines" :key="d.code" class="bg-[#12181F] p-6">
            <div class="flex items-center justify-between">
              <span class="font-mono text-xs tracking-widest text-[#FFB000]">{{ d.code }}</span>
              <span class="font-mono text-xs text-[#6B7785]">{{ d.level }}%</span>
            </div>
            <h3 class="mt-3 text-sm font-semibold text-[#E4E9EF]">{{ d.name }}</h3>
            <p class="mt-2 text-xs leading-relaxed text-[#6B7785]">{{ d.detail }}</p>
            <div class="mt-4 h-1 w-full overflow-hidden rounded-full bg-white/10">
              <div
                class="h-full rounded-full bg-[#FFB000]"
                :style="{ width: d.level + '%' }"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ROSTER -->
    <section id="roster" class="border-b border-white/10">
      <div class="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <p class="font-mono text-xs tracking-[0.3em] text-[#FFB000]">THE ROSTER</p>
        <h2 class="mt-3 max-w-2xl text-2xl font-semibold leading-snug md:text-3xl">
          Callsigns, specialties, and the numbers behind them.
        </h2>

        <div class="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div
            v-for="member in roster"
            :key="member.callsign"
            class="rounded-md border border-white/10 bg-[#12181F] p-6"
          >
            <div class="flex items-start justify-between gap-4">
              <div>
                <div class="font-mono text-base font-semibold text-[#E4E9EF]">{{ member.callsign }}</div>
                <div class="mt-1 text-xs tracking-wide text-[#6B7785]">{{ member.role }}</div>
              </div>
              <div class="flex shrink-0 gap-4 text-right font-mono text-xs">
                <div v-for="s in member.stats" :key="s.k">
                  <div class="text-[#38BDF8]">{{ s.v }}</div>
                  <div class="text-[#6B7785]">{{ s.k }}</div>
                </div>
              </div>
            </div>
            <p class="mt-4 text-sm leading-relaxed text-[#9AA4B0]">{{ member.bio }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="mx-auto max-w-6xl px-6 py-16 md:py-20">
      <div class="flex flex-col items-start justify-between gap-8 rounded-md border border-white/10 bg-[#12181F] p-8 md:flex-row md:items-center md:p-10">
        <div>
          <p class="font-mono text-xs tracking-[0.3em] text-[#FFB000]">WANT TO REACH US</p>
          <h3 class="mt-3 max-w-md text-xl font-semibold leading-snug md:text-2xl">
            Sponsors, press, and fellow teams — open a channel.
          </h3>
        </div>
        <a
          href="/contact"
          class="shrink-0 rounded-sm border border-[#FFB000] bg-[#FFB000] px-6 py-3 font-mono text-xs font-semibold tracking-widest text-[#0A0E12] transition hover:bg-transparent hover:text-[#FFB000]"
        >
          CONTACT THE TEAM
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
</style>
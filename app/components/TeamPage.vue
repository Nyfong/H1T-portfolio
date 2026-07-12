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
    callsign: 'DarkHamster',
    role: 'Captain / Binary Exploitation, Web Security, Forensics & Incident Response',
    image: 'https://i.pinimg.com/736x/d8/36/9f/d8369f38b0f6f0af3100b6708b2ea735.jpg' // Replace with real images later
  },
  {
    callsign: 'Fx8$G',
    role: 'Binary Exploitation, Web Security',
    image: 'https://cdna.artstation.com/p/assets/images/images/052/004/156/large/yurii-ray-preview0.jpg?1658730247'
  },
  {
    callsign: 'N.Maryna',
    role: 'Forensics & Incident Response',
    image: 'https://www.thenftmag.io/wp-content/uploads/2022/07/cad4bfbf5865373863079de16f260d67-1-1.png'
  },
  {
    callsign: 'S.TityaPong',
    role: 'Forensics & Incident Response',
    image: 'https://airnfts.s3.amazonaws.com/nft-images/20211206/Masked_Soldier_33_1638754481056.png'
  }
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
          H1T is a CTF team built by cybersecurity enthusiasts who thrive on solving complex challenges. 
          Across every competition, our members specialize in different security domains, combining 
          individual expertise into one coordinated force under the pressure of the clock.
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
              <div class="h-full rounded-full bg-[#FFB000]" :style="{ width: d.level + '%' }"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ROSTER with Images -->
    <section id="roster" class="border-b border-white/10">
      <div class="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <p class="font-mono text-xs tracking-[0.3em] text-[#FFB000]">THE ROSTER</p>
        <h2 class="mt-3 max-w-2xl text-2xl font-semibold leading-snug md:text-3xl">
          Meet the H1T Team
        </h2>

        <div class="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div
            v-for="member in roster"
            :key="member.callsign"
            class="group bg-[#12181F] rounded-2xl overflow-hidden border border-white/10 hover:border-[#FFB000]/30 transition-all duration-300"
          >
            <!-- Member Image -->
            <div class="aspect-square overflow-hidden bg-[#0A0E12]">
              <img
                :src="member.image"
                :alt="member.callsign"
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <!-- Info -->
            <div class="p-6">
              <div class="font-mono text-2xl font-semibold text-[#E4E9EF] tracking-tight">
                {{ member.callsign }}
              </div>
              <div class="mt-1 text-[#FFB000] text-sm font-medium">
                {{ member.role }}
              </div>
            </div>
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
/* Existing styles */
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
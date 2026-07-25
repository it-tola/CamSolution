<script setup lang="ts">
interface CaseStudy {
  tag: string
  name: string
  description: string
  gradientFrom: string
  gradientTo: string
}

const studies: CaseStudy[] = [
  {
    tag: 'Premium Software Development Portfolio',
    name: 'Sparrow Wealth Management',
    description:
      'Real-time trading platform handling $2B in daily transactions with millisecond precision.',
    gradientFrom: 'from-blue-500/20',
    gradientTo: 'to-cyan-400/10',
  },
  {
    tag: 'Logistics & Route Intelligence',
    name: 'Devinatrix AI',
    description:
      'Autonomous logistics engine that reduced delivery costs by 34% for Chicago logistics operations.',
    gradientFrom: 'from-violet-500/20',
    gradientTo: 'to-fuchsia-400/10',
  },
]
</script>

<template>
  <section id="portfolio" class="mx-auto max-w-7xl px-6 py-20">
    <div class="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p class="eyebrow">Case Studies</p>
        <h2 class="mt-3 text-3xl font-bold text-white sm:text-4xl">Precision at Scale</h2>
        <p class="mt-4 max-w-xl text-slate-400">
          Explore how we've helped category-leading companies build mission-critical software
          systems.
        </p>
      </div>
      <a href="#portfolio" class="flex shrink-0 items-center gap-1 text-sm font-semibold text-accent-blue hover:text-blue-400">
        View All Projects
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </a>
    </div>

    <div class="mt-10 grid gap-6 md:grid-cols-2">
      <article v-for="study in studies" :key="study.name" class="card overflow-hidden">
        <div
          class="flex h-48 items-center justify-center bg-gradient-to-br px-8"
          :class="[study.gradientFrom, study.gradientTo]"
        >
          <p class="text-center text-xs font-semibold uppercase tracking-widest text-white/50">
            {{ study.tag }}
          </p>
        </div>
        <div class="p-6">
          <h3 class="text-lg font-bold text-white">{{ study.name }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-400">{{ study.description }}</p>
          <div class="mt-5 flex gap-3">
            <a href="#" class="btn-outline !px-4 !py-2 text-xs">Live Preview</a>
            <a href="#" class="text-xs font-semibold text-accent-blue hover:text-blue-400 self-center">Case Study →</a>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

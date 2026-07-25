<script setup lang="ts">
interface Reason {
  title: string
  description: string
  icon: string
}

interface Stat {
  value: string
  label: string
}

const reasons: Reason[] = [
  {
    title: 'Architectural Velocity',
    description:
      "We don't just write code, we architect for speed and scale, ensuring your product never gets bottlenecked by legacy tech.",
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
  },
  {
    title: 'Hardened Security',
    description:
      'Security is baked into everything we build, from architecture to deployment, with rigorous penetration testing and compliance.',
    icon: 'M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z',
  },
  {
    title: 'Elite Engineering',
    description:
      'Our team consists of former lead engineers from Tier-1 tech firms, bringing top-tier expertise to every project.',
    icon: 'M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443',
  },
]

const stats: Stat[] = [
  { value: '76+', label: 'Projects Delivered' },
  { value: '65%', label: 'Satisfaction Rate' },
  { value: '9+', label: 'Years of Expertise' },
  { value: '12+', label: 'Global Support' },
]
</script>

<template>
  <section id="about" class="mx-auto max-w-7xl px-6 py-20">
    <h2 class="text-center text-3xl font-bold text-white sm:text-4xl">
      Why Industry Leaders Choose <span class="gradient-text">CamSolution</span>
    </h2>

    <div class="mt-14 grid gap-12 lg:grid-cols-2 lg:items-center">
      <ul class="space-y-8">
        <li v-for="reason in reasons" :key="reason.title" class="flex gap-4">
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-blue/10 text-accent-blue">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
              <path stroke-linecap="round" stroke-linejoin="round" :d="reason.icon" />
            </svg>
          </div>
          <div>
            <h3 class="font-semibold text-white">{{ reason.title }}</h3>
            <p class="mt-1 text-sm leading-relaxed text-slate-400">{{ reason.description }}</p>
          </div>
        </li>
      </ul>

      <div class="grid grid-cols-2 gap-4">
        <div v-for="stat in stats" :key="stat.label" class="card p-8 text-center">
          <p class="text-3xl font-extrabold gradient-text sm:text-4xl">{{ stat.value }}</p>
          <p class="mt-2 text-xs font-medium uppercase tracking-wide text-slate-500">{{ stat.label }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

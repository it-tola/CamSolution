<script setup lang="ts">
interface Step {
  number: string
  title: string
  description: string
  color: string
}

const steps: Step[] = [
  {
    number: '01',
    title: 'Discovery',
    description:
      'In-depth technical feasibility, requirement gathering, and market analysis to lay a rock-solid foundation.',
    color: 'bg-accent-blue',
  },
  {
    number: '02',
    title: 'Architecture',
    description:
      'High-fidelity UI/UX prototyping and system architecture design focused on long-term scalability.',
    color: 'bg-cyan-400',
  },
  {
    number: '03',
    title: 'Development',
    description:
      'Agile engineering cycles with continuous delivery, rigorous testing, and code review.',
    color: 'bg-accent-violet',
  },
  {
    number: '04',
    title: 'Deployment',
    description:
      'Global rollout via edge networks with 24/7 monitoring and performance optimization.',
    color: 'bg-fuchsia-400',
  },
]
</script>

<template>
  <section class="mx-auto max-w-4xl px-6 py-20">
    <div class="text-center">
      <h2 class="text-3xl font-bold text-white sm:text-4xl">Engineered Workflow</h2>
      <p class="mt-3 text-slate-400">A streamlined approach to transforming vision into reality.</p>
    </div>

    <ol class="relative mt-16">
      <div class="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-white/[0.08] sm:block" />

      <li
        v-for="(step, i) in steps"
        :key="step.number"
        class="relative mb-12 flex flex-col items-center gap-4 last:mb-0 sm:flex-row sm:gap-8"
        :class="i % 2 === 1 ? 'sm:flex-row-reverse' : ''"
      >
        <div class="w-full text-center sm:w-1/2" :class="i % 2 === 1 ? 'sm:text-left' : 'sm:text-right'">
          <p class="text-xs font-semibold tracking-widest text-slate-600">{{ step.number }}</p>
          <h3 class="mt-1 text-lg font-bold text-white">{{ step.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-400">{{ step.description }}</p>
        </div>

        <div class="relative z-10 h-4 w-4 shrink-0 rounded-full ring-4 ring-base-900" :class="step.color" />

        <div class="hidden w-1/2 sm:block" />
      </li>
    </ol>
  </section>
</template>

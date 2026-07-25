<script setup lang="ts">
interface Plan {
  name: string
  tagline: string
  price: string
  period?: string
  features: string[]
  cta: string
  highlighted?: boolean
}

const plans: Plan[] = [
  {
    name: 'Starter',
    tagline: 'Ideal for early-stage MVPs',
    price: '$1,900',
    period: '/month',
    features: ['Dedicated Lead Engineer', 'UI/UX Prototype', 'Cloud Architecture Setup'],
    cta: 'Select Plan',
  },
  {
    name: 'Professional',
    tagline: 'For rapid growth companies',
    price: '$1,500',
    period: '/month',
    features: [
      '3 Dedicated Engineers',
      'Full-stack Development',
      'DevOps & CI/CD Setup',
      '24/7 Priority Support',
    ],
    cta: 'Select Plan',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    tagline: 'Custom large-scale projects',
    price: 'Custom',
    features: [
      'Unlimited Engineering Team',
      'AI & Machine Learning Ops',
      'SOC2 & ISO Compliance',
      'Dedicated Product Manager',
    ],
    cta: 'Contact Sales',
  },
]
</script>

<template>
  <section id="pricing" class="mx-auto max-w-7xl px-6 py-20">
    <div class="mx-auto max-w-2xl text-center">
      <h2 class="text-3xl font-bold text-white sm:text-4xl">Flexible Engagement Models</h2>
      <p class="mt-4 text-slate-400">Tailored solutions for startups, scale-ups, and enterprises.</p>
    </div>

    <div class="mt-14 grid gap-6 md:grid-cols-3">
      <div
        v-for="plan in plans"
        :key="plan.name"
        class="relative flex flex-col rounded-2xl border p-8"
        :class="
          plan.highlighted
            ? 'border-accent-blue/50 bg-base-800 shadow-glow'
            : 'card'
        "
      >
        <span
          v-if="plan.highlighted"
          class="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent-blue px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white"
        >
          Most Popular
        </span>

        <h3 class="text-lg font-bold text-white">{{ plan.name }}</h3>
        <p class="mt-1 text-sm text-slate-500">{{ plan.tagline }}</p>

        <p class="mt-6 flex items-baseline gap-1">
          <span class="text-4xl font-extrabold text-white">{{ plan.price }}</span>
          <span v-if="plan.period" class="text-sm text-slate-500">{{ plan.period }}</span>
        </p>

        <ul class="mt-6 flex-1 space-y-3">
          <li v-for="feature in plan.features" :key="feature" class="flex items-start gap-2 text-sm text-slate-300">
            <svg xmlns="http://www.w3.org/2000/svg" class="mt-0.5 h-4 w-4 shrink-0 text-accent-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
            {{ feature }}
          </li>
        </ul>

        <a
          href="#contact"
          class="mt-8 w-full"
          :class="plan.highlighted ? 'btn-primary' : 'btn-outline'"
        >
          {{ plan.cta }}
        </a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import UiIcon from './UiIcon.vue'
import type { IconName } from '../types/icon'
import { vReveal } from '../directives/reveal'

interface Step {
  number: string
  title: string
  description: string
  icon: IconName
}

const steps: Step[] = [
  { number: '01', title: 'Listen & define', description: 'Understand the business, the people using the product, and the problem worth solving.', icon: 'chat' },
  { number: '02', title: 'Plan & design', description: 'Set a realistic first-release scope and review the important flows before building.', icon: 'layers' },
  { number: '03', title: 'Build in steps', description: 'Ship working increments, get feedback, and keep priorities visible as we go.', icon: 'code' },
  { number: '04', title: 'Launch & support', description: 'Prepare the release, hand over clearly, and agree what support makes sense next.', icon: 'rocket' },
]
</script>

<template>
  <section id="process" class="process-section section-pad">
    <div class="section-wrap">
      <header v-reveal>
        <p class="eyebrow">A considered process</p>
        <h2 class="section-title display-serif">No black box. No big reveal.</h2>
        <p class="section-lead">A straightforward path from first conversation to a product people can use.</p>
      </header>
      <div class="process-list">
        <article v-for="(step, index) in steps" :key="step.number" v-reveal="index * 75" class="process-step">
          <div class="process-step-top">
            <span>{{ step.number }}</span>
            <span class="icon-badge"><UiIcon :name="step.icon" /></span>
          </div>
          <h3>{{ step.title }}</h3>
          <p>{{ step.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

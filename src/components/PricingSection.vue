<script setup lang="ts">
import UiIcon from './UiIcon.vue'
import type { IconName } from '../types/icon'
import { vReveal } from '../directives/reveal'

interface EstimateStep {
  label: string
  title: string
  description: string
  icon: IconName
}

const estimateSteps: EstimateStep[] = [
  { label: 'First', title: 'Share the context', description: 'What you are trying to improve, who it is for, and any deadlines or constraints.', icon: 'chat' },
  { label: 'Then', title: 'Agree on a first release', description: 'We outline the features, assumptions, and a sensible sequence of work together.', icon: 'checklist' },
  { label: 'Before we start', title: 'Review a written proposal', description: 'You see the deliverables, timing, and cost. Work begins only after you approve them.', icon: 'document' },
]
</script>

<template>
  <section id="pricing" class="section-pad">
    <div class="section-wrap pricing-layout">
      <div v-reveal>
        <p class="eyebrow">Working together</p>
        <h2 class="section-title display-serif">A useful estimate starts with a real conversation.</h2>
        <p class="section-lead">
          Project cost depends on what you are building and what already exists. We propose a
          defined scope and milestones before work begins — no invented package prices.
        </p>
        <a href="mailto:tola.dev001@gmail.com?subject=Project%20scope%20and%20estimate" class="text-link">
          Ask for an estimate <span aria-hidden="true">→</span>
        </a>
      </div>
      <div class="pricing-list">
        <article
          v-for="(step, index) in estimateSteps"
          :key="step.label"
          v-reveal="index * 80"
          class="pricing-row"
        >
          <div class="pricing-label">
            <span class="icon-badge icon-badge-small"><UiIcon :name="step.icon" /></span>
            <span>{{ step.label }}</span>
          </div>
          <div><h3>{{ step.title }}</h3><p>{{ step.description }}</p></div>
        </article>
      </div>
    </div>
  </section>
</template>

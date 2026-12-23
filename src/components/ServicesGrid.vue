<script setup lang="ts">
import UiIcon from './UiIcon.vue'
import type { IconName } from '../types/icon'
import { vReveal } from '../directives/reveal'

interface Service {
  number: string
  title: string
  description: string
  icon: IconName
}

const services: Service[] = [
  { number: '01', title: 'Web applications', description: 'Customer portals, internal tools, and business platforms designed for the way your team works.', icon: 'window' },
  { number: '02', title: 'Websites & commerce', description: 'Fast, considered websites and online stores that make it easier for customers to take the next step.', icon: 'shop' },
  { number: '03', title: 'Mobile products', description: 'Useful iOS and Android experiences, from the first customer journey to release.', icon: 'phone' },
  { number: '04', title: 'Product discovery', description: 'A practical first phase to align on users, priorities, scope, and what to build first.', icon: 'compass' },
  { number: '05', title: 'Design & prototyping', description: 'Testable flows and interface design, reviewed with your team before development.', icon: 'pencil' },
  { number: '06', title: 'Ongoing care', description: 'A steady engineering partner for improvements, maintenance, and the next release.', icon: 'support' },
]
</script>

<template>
  <section id="services" class="services-section section-pad">
    <div class="section-wrap">
      <div v-reveal class="services-head">
        <div>
          <p class="eyebrow">What we do</p>
          <h2 class="section-title display-serif">The right work, in the right order.</h2>
        </div>
        <p class="section-lead">
          Start with a defined piece of work or bring us in from the first sketch. Either way,
          we keep decisions visible and the scope understandable.
        </p>
      </div>
      <div class="service-list">
        <article v-for="(service, index) in services" :key="service.number" v-reveal="index * 65" class="service-item">
          <div class="service-topline">
            <span class="service-number">{{ service.number }}</span>
            <span class="icon-badge"><UiIcon :name="service.icon" /></span>
          </div>
          <h3>{{ service.title }}</h3>
          <p>{{ service.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

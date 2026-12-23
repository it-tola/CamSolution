<script setup lang="ts">
import UiIcon from './UiIcon.vue'
import { vReveal } from '../directives/reveal'
import type { Project } from '../types/project'

defineProps<{ project: Project }>()
const emit = defineEmits<{ back: [] }>()
</script>

<template>
  <section class="project-detail section-pad">
    <div class="section-wrap">
      <a class="project-back-link" href="/#portfolio" @click.prevent="emit('back')">
        <UiIcon name="chevron-left" /> Back to selected work
      </a>

      <div v-reveal class="project-detail-header">
        <div class="project-detail-copy">
          <p class="eyebrow">{{ project.role }} · {{ project.year }}</p>
          <h1 class="project-detail-title display-serif">{{ project.title }}</h1>
          <p class="project-detail-summary">{{ project.summary }}</p>
          <div class="project-tags" aria-label="Project technologies and topics">
            <span v-for="tag in project.tags" :key="tag">{{ tag }}</span>
          </div>
          <a class="btn-primary project-demo-link" :href="project.live" target="_blank" rel="noopener noreferrer">
            {{ project.demoLabel }} <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div class="work-visual project-detail-visual">
          <img
            class="work-sticker"
            :src="project.image"
            :alt="project.imageAlt"
            width="320"
            height="260"
          />
        </div>
      </div>

      <div v-reveal="100" class="project-detail-content">
        <section>
          <p class="eyebrow">Project overview</p>
          <h2 class="display-serif">The idea and the work</h2>
          <p>{{ project.description }}</p>
        </section>
        <section>
          <p class="eyebrow">Highlights</p>
          <h2 class="display-serif">What it includes</h2>
          <ul class="project-highlights">
            <li v-for="highlight in project.highlights" :key="highlight">{{ highlight }}</li>
          </ul>
        </section>
      </div>
    </div>
  </section>
</template>

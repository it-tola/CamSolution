<script setup lang="ts">
import { projects } from '../data/projects'
import { vReveal } from '../directives/reveal'

const emit = defineEmits<{ openProject: [slug: string] }>()
</script>

<template>
  <section id="portfolio" class="work-section section-pad">
    <div class="section-wrap">
      <div v-reveal class="work-head">
        <div>
          <p class="eyebrow">Selected work</p>
          <h2 class="section-title display-serif">Useful by design.</h2>
        </div>
        <p class="section-lead">
          A selection of web applications, design concepts, and academic projects. Each
          illustration is a project-specific thumbnail, not a product screenshot.
        </p>
      </div>

      <div class="work-grid">
        <article
          v-for="(project, index) in projects"
          :key="project.slug"
          v-reveal="index * 80"
          class="work-card"
        >
          <div class="work-visual">
            <span class="project-year">{{ project.year }}</span>
            <img class="work-sticker" :src="project.image" :alt="project.imageAlt" width="240" height="200" />
          </div>
          <div class="work-copy">
            <p class="work-meta">{{ project.role }}</p>
            <h3>
              <a
                :href="`?project=${project.slug}`"
                @click.prevent="emit('openProject', project.slug)"
              >{{ project.title }}</a>
            </h3>
            <p class="project-summary">{{ project.summary }}</p>
            <div class="work-card-actions">
              <a
                class="work-link btn-outline"
                :href="`?project=${project.slug}`"
                @click.prevent="emit('openProject', project.slug)"
              >
                View details <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

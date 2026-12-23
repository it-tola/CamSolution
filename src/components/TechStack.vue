<script setup lang="ts">
import { vReveal } from '../directives/reveal'

const stack = [
  { name: 'Vue', icon: 'https://cdn.simpleicons.org/vuedotjs/4FC08D' },
  { name: 'React', icon: 'https://cdn.simpleicons.org/react/61DAFB' },
  { name: 'TypeScript', icon: 'https://cdn.simpleicons.org/typescript/3178C6' },
  { name: 'Node.js', icon: 'https://cdn.simpleicons.org/nodedotjs/339933' },
  { name: 'Python', icon: 'https://cdn.simpleicons.org/python/3776AB' },
  { name: 'PostgreSQL', icon: 'https://cdn.simpleicons.org/postgresql/4169E1' },
  { name: 'AWS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
  { name: 'Docker', icon: 'https://cdn.simpleicons.org/docker/2496ED' },
]
</script>

<template>
  <section id="technologies" class="technology-section">
    <div class="section-wrap technology-row">
      <div class="technology-intro">
        <img
          class="technology-illustration"
          src="/images/product-toolkit.svg"
          alt=""
          aria-hidden="true"
          width="120"
          height="120"
        />
        <p>Tools chosen for the product, not the trend.</p>
      </div>
      <div class="technology-list">
        <span v-for="(technology, index) in stack" :key="technology.name" v-reveal="index * 45" class="technology-chip">
          <img
            :src="technology.icon"
            :alt="`${technology.name} logo`"
            width="24"
            height="24"
            loading="lazy"
            decoding="async"
          />
          {{ technology.name }}
        </span>
      </div>
    </div>
  </section>
</template>

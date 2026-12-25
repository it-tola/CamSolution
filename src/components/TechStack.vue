<script setup lang="ts">
import { vReveal } from '../directives/reveal'

const categories = [
  {
    label: 'BACKEND',
    items: [
      { name: 'Node.js', icon: 'https://cdn.simpleicons.org/nodedotjs/339933' },
      { name: 'Python', icon: 'https://cdn.simpleicons.org/python/3776AB' },
      {
        name: 'Java',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/java/java-original.svg',
      },
      { name: 'Spring Boot', icon: 'https://cdn.simpleicons.org/springboot/6DB33F' },
      { name: 'Laravel', icon: 'https://cdn.simpleicons.org/laravel/FF2D20' },
      { name: 'Vania', icon: 'https://cdn.simpleicons.org/dart/0175C2' },
      { name: 'Dart Frog', icon: 'https://cdn.simpleicons.org/dart/0175C2' },
    ],
  },
  {
    label: 'FRONTEND',
    items: [
      { name: 'Vue', icon: 'https://cdn.simpleicons.org/vuedotjs/4FC08D' },
      { name: 'React', icon: 'https://cdn.simpleicons.org/react/61DAFB' },
      { name: 'Next.js', icon: 'https://cdn.simpleicons.org/nextdotjs/000000' },
      {
        name: 'AngularJS',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/angularjs/angularjs-original.svg',
      },
      { name: 'TypeScript', icon: 'https://cdn.simpleicons.org/typescript/3178C6' },
      { name: 'JavaScript', icon: 'https://cdn.simpleicons.org/javascript/F7DF1E' },
    ],
  },
  {
    label: 'MOBILE APP',
    items: [
      { name: 'Flutter', icon: 'https://cdn.simpleicons.org/flutter/02569B' },
      { name: 'Dart', icon: 'https://cdn.simpleicons.org/dart/0175C2' },
    ],
  },
  {
    label: 'DATA',
    items: [
      { name: 'PostgreSQL', icon: 'https://cdn.simpleicons.org/postgresql/4169E1' },
      { name: 'MySQL', icon: 'https://cdn.simpleicons.org/mysql/4479A1' },
      { name: 'MongoDB', icon: 'https://cdn.simpleicons.org/mongodb/47A248' },
    ],
  },
  {
    label: 'CLOUD & DEVOPS',
    items: [
      {
        name: 'AWS',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/amazonwebservices/amazonwebservices-original-wordmark.svg',
      },
      { name: 'Docker', icon: 'https://cdn.simpleicons.org/docker/2496ED' },
    ],
  },
]
</script>

<template>
  <section id="technologies" class="stack-section">
    <div class="stack-wrap">
      <!-- Header row matching reference -->
      <header class="stack-header">
        <div class="stack-title-row">
          <span class="stack-index">04</span>
          <h2 class="stack-title">Stack</h2>
        </div>
        <span class="stack-note">// the toolbox</span>
      </header>

      <!-- Open 2-column category grid -->
      <div class="stack-grid">
        <div
          v-for="(group, groupIndex) in categories"
          :key="group.label"
          v-reveal="groupIndex * 60"
          class="stack-group"
        >
          <h3 class="stack-label">// {{ group.label }}</h3>
          <div class="stack-list">
            <span
              v-for="technology in group.items"
              :key="technology.name"
              class="stack-tag"
            >
              <img
                :src="technology.icon"
                :alt="`${technology.name} logo`"
                width="18"
                height="18"
                loading="lazy"
                decoding="async"
              />
              {{ technology.name }}
            </span>
          </div>
        </div>
      </div>

      <!-- Bottom dashed divider -->
      <hr class="stack-divider" />
    </div>
  </section>
</template>

<style scoped>
.stack-section {
  background-color: #fff8f0;
  padding: 4.5rem 1.5rem 3.5rem;
}

.stack-wrap {
  max-width: 1080px;
  margin: 0 auto;
}

/* Header */
.stack-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 2.5rem;
}

.stack-title-row {
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
}

.stack-index {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.85rem;
  font-weight: 700;
  color: #e06816;
}

.stack-title {
  margin: 0;
  font-size: clamp(2rem, 3.5vw, 2.75rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #1a202c;
  line-height: 1.1;
}

.stack-note {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.9rem;
  font-style: italic;
  color: #6b7280;
  white-space: nowrap;
}

/* 2-column open grid */
.stack-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2.25rem 3.5rem;
}

.stack-group {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.stack-label {
  margin: 0;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: #64748b;
  text-transform: uppercase;
}

.stack-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
}

/* Rectangular crisp tags matching reference */
.stack-tag {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.48rem 0.85rem;
  background: #ffffff;
  border: 1px solid #d5dbe1;
  border-radius: 2px;
  font-size: 0.88rem;
  font-weight: 500;
  color: #1f2937;
  white-space: nowrap;
  transition: transform 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;
  cursor: default;
}

.stack-tag:hover {
  transform: translateY(-2px);
  border-color: #e06816;
  box-shadow: 0 4px 10px rgba(224, 104, 22, 0.1);
}

.stack-tag img {
  width: 18px;
  height: 18px;
  object-fit: contain;
  flex-shrink: 0;
}

.stack-divider {
  border: none;
  border-top: 1px dashed #d6cfc7;
  margin: 3.5rem 0 0;
}

@media (max-width: 720px) {
  .stack-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .stack-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.35rem;
  }
}
</style>
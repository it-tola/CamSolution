<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{ projectPage?: boolean }>()
const mobileOpen = ref(false)
const links = [
  { label: 'Services', href: '#services' },
  { label: 'Selected work', href: '#portfolio' },
  { label: 'Approach', href: '#process' },
  { label: 'About', href: '#about' },
]
const navHref = (href: string) => props.projectPage ? `/${href}` : href
</script>

<template>
  <header class="site-header">
    <nav class="site-nav" aria-label="Main navigation">
      <a :href="navHref('#top')" class="brand" aria-label="CamSolution home">
        <img class="brand-mark" src="/images/camsolution-mark.svg" alt="" aria-hidden="true" width="36" height="36" />
        <span class="brand-name">CamSolution</span>
      </a>
      <ul class="nav-links">
        <li v-for="link in links" :key="link.label"><a :href="navHref(link.href)">{{ link.label }}</a></li>
      </ul>
      <div class="nav-actions">
        <a :href="navHref('#contact')" class="nav-contact">Get in touch</a>
        <a :href="navHref('#start')" class="btn-primary nav-cta">Discuss a project <span aria-hidden="true">↗</span></a>
      </div>
      <button
        class="menu-toggle"
        type="button"
        :aria-expanded="mobileOpen"
        aria-controls="mobile-navigation"
        :aria-label="mobileOpen ? 'Close navigation menu' : 'Open navigation menu'"
        @click="mobileOpen = !mobileOpen"
      >
        <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
          <path v-if="!mobileOpen" stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" />
          <path v-else stroke-linecap="round" d="m6 6 12 12M18 6 6 18" />
        </svg>
      </button>
    </nav>
    <div v-if="mobileOpen" id="mobile-navigation" class="mobile-menu">
      <a v-for="link in links" :key="link.label" :href="navHref(link.href)" @click="mobileOpen = false">{{ link.label }}</a>
      <a :href="navHref('#contact')" @click="mobileOpen = false">Get in touch</a>
      <a :href="navHref('#start')" class="btn-primary" @click="mobileOpen = false">Discuss a project ↗</a>
    </div>
  </header>
</template>

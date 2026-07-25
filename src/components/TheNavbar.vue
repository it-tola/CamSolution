<script setup lang="ts">
import { ref } from 'vue'

interface NavLink {
  label: string
  href: string
  active?: boolean
}

const links: NavLink[] = [
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Technologies', href: '#technologies' },
  { label: 'Pricing', href: '#pricing', active: true },
  { label: 'About', href: '#about' },
  { label: 'Blog', href: '#blog' },
]

const mobileOpen = ref(false)
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-white/[0.06] bg-base-900/80 backdrop-blur-md">
    <nav class="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
      <a href="#" class="text-sm font-extrabold tracking-widest text-white">
        Cam<span class="text-accent-blue">Solution</span>
      </a>

      <ul class="hidden items-center gap-8 md:flex">
        <li v-for="link in links" :key="link.label">
          <a
            :href="link.href"
            class="text-sm font-medium transition-colors"
            :class="link.active ? 'text-white' : 'text-slate-400 hover:text-white'"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>

      <div class="hidden items-center gap-6 md:flex">
        <a href="#contact" class="text-sm font-medium text-slate-400 hover:text-white">Contact</a>
        <a href="#start" class="btn-primary !px-5 !py-2.5 text-xs">Get Started</a>
      </div>

      <button
        class="text-white md:hidden"
        aria-label="Toggle menu"
        @click="mobileOpen = !mobileOpen"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path v-if="!mobileOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </nav>

    <div v-if="mobileOpen" class="border-t border-white/[0.06] bg-base-900 px-6 py-4 md:hidden">
      <ul class="flex flex-col gap-4">
        <li v-for="link in links" :key="link.label">
          <a :href="link.href" class="text-sm font-medium text-slate-300" @click="mobileOpen = false">
            {{ link.label }}
          </a>
        </li>
        <li><a href="#contact" class="text-sm font-medium text-slate-300">Contact</a></li>
      </ul>
      <a href="#start" class="btn-primary mt-4 w-full !py-2.5 text-xs">Get Started</a>
    </div>
  </header>
</template>

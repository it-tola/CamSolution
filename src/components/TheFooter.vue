<script setup lang="ts">
interface FooterColumn {
  title: string
  links: string[]
}

const columns: FooterColumn[] = [
  {
    title: 'Services',
    links: ['Custom Software', 'AI & ML Ops', 'Cloud Architecture', 'Mobile Engineering'],
  },
  {
    title: 'Resources',
    links: ['Case Studies', 'Documentation', 'Tech Blog', 'Newsletter'],
  },
  {
    title: 'Company',
    links: ['About Us', 'Careers', 'Privacy Policy', 'Terms of Service'],
  },
]
</script>

<template>
  <footer class="border-t border-white/[0.06] px-6 pb-8 pt-16">
    <div class="mx-auto grid max-w-7xl gap-12 sm:grid-cols-2 lg:grid-cols-5">
      <div class="lg:col-span-2">
        <a href="#" class="text-sm font-extrabold tracking-widest text-white">
          Cam<span class="text-accent-blue">Solution</span>
        </a>
        <p class="mt-4 max-w-xs text-sm leading-relaxed text-slate-500">
          Architects of the next generation of digital transformation with clinical precision and
          visionary engineering.
        </p>
        <div class="mt-6 flex gap-3">
          <a
            v-for="n in 3"
            :key="n"
            href="#"
            class="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-slate-500 transition hover:border-white/30 hover:text-white"
          >
            <span class="h-2 w-2 rounded-full bg-current" />
          </a>
        </div>
      </div>

      <div v-for="col in columns" :key="col.title">
        <h4 class="text-xs font-semibold uppercase tracking-widest text-slate-500">{{ col.title }}</h4>
        <ul class="mt-4 space-y-3">
          <li v-for="link in col.links" :key="link">
            <a href="#" class="text-sm text-slate-400 hover:text-white">{{ link }}</a>
          </li>
        </ul>
      </div>

      <div id="contact">
        <h4 class="text-xs font-semibold uppercase tracking-widest text-slate-500">Contact</h4>
        <ul class="mt-4 space-y-3 text-sm text-slate-400">
          <li>Tola Nam</li>
          <li>+855 887991349</li>
          <li>tola.dev001@gmail.com</li>
        </ul>
      </div>
    </div>

    <div class="mx-auto mt-14 max-w-7xl border-t border-white/[0.06] pt-6 text-center text-xs text-slate-600">
      © 2026 CamSolution. Precision-engineered for the future of software.
    </div>
  </footer>
</template>

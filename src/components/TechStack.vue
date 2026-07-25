<script setup lang="ts">
const stack: string[] = ['AWS', 'REACT', 'VUE', 'PYTHON', 'KUBERNETES', 'MONGODB', 'DOCKER', 'GRAPHQL']
</script>

<template>
  <section id="technologies" class="border-y border-white/[0.06] bg-base-850/60 py-10">
    <p class="text-center text-xs font-medium uppercase tracking-[0.2em] text-slate-600">
      Engineered with the modern stack
    </p>
    <div class="mx-auto mt-6 flex max-w-5xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-6">
      <span
        v-for="tech in stack"
        :key="tech"
        class="text-sm font-semibold tracking-wide text-slate-500 transition hover:text-slate-300"
      >
        {{ tech }}
      </span>
    </div>
  </section>
</template>

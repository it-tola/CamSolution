<script setup lang="ts"></script>

<template>
  <section class="mx-auto max-w-5xl px-6 pb-20 pt-20 text-center sm:pt-28">
    <h1 class="text-4xl font-extrabold leading-[1.1] text-white sm:text-6xl">
      Transforming Ideas Into
      <span class="gradient-text">Powerful Digital</span>
      Products
    </h1>

    <p class="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
      camSolution is a precision-engineered development platform for visionary founders. We
      architect high-performance software that defines the future of digital transformation.
    </p>

    <div class="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
      <a href="#start" class="btn-primary w-full sm:w-auto">Start Your Project</a>
      <a href="#consult" class="btn-outline w-full sm:w-auto">Book Free Consultation</a>
    </div>

    <div class="mt-14 flex items-center justify-center gap-3">
      <div class="flex -space-x-3">
        <div
          v-for="n in 4"
          :key="n"
          class="h-8 w-8 rounded-full border-2 border-base-900 bg-gradient-to-br from-accent-blue to-accent-violet"
        />
      </div>
      <span class="text-sm text-slate-500">Trusted by 500+ industry leaders</span>
    </div>
  </section>
</template>

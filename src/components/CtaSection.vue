<script setup lang="ts">
import { vReveal } from '../directives/reveal'
</script>

<template>
  <section id="start" class="cta-section">
    <div v-reveal class="section-wrap cta-inner">
      <div>
        <p class="eyebrow">Have something in mind?</p>
        <h2 class="display-serif">Let’s make the next step clear.</h2>
      </div>
      <div>
        <p>Send a short note about your project. We’ll reply personally and work out whether we’re a good fit.</p>
        <a href="mailto:tola.dev001@gmail.com?subject=Let's%20talk%20about%20a%20project" class="btn-primary">
          Start a conversation <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  </section>
</template>

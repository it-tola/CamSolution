<script setup lang="ts">
import TheNavbar from './components/TheNavbar.vue'
import HeroSection from './components/HeroSection.vue'
import ServicesGrid from './components/ServicesGrid.vue'
import CaseStudies from './components/CaseStudies.vue'
import TechStack from './components/TechStack.vue'
import WhyUs from './components/WhyUs.vue'
import WorkflowTimeline from './components/WorkflowTimeline.vue'
import PricingSection from './components/PricingSection.vue'
import CtaSection from './components/CtaSection.vue'
import TheFooter from './components/TheFooter.vue'
</script>

<template>
  <div class="min-h-screen text-white antialiased">
    <TheNavbar />
    <main>
      <HeroSection />
      <ServicesGrid />
      <CaseStudies />
      <TechStack />
      <WhyUs />
      <WorkflowTimeline />
      <PricingSection />
      <CtaSection />
    </main>
    <TheFooter />
  </div>
</template>

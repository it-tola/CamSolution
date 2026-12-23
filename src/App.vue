<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import UiIcon from './components/UiIcon.vue'
import TheNavbar from './components/TheNavbar.vue'
import HeroSection from './components/HeroSection.vue'
import ServicesGrid from './components/ServicesGrid.vue'
import CaseStudies from './components/CaseStudies.vue'
import ProjectDetail from './components/ProjectDetail.vue'
import TechStack from './components/TechStack.vue'
import WhyUs from './components/WhyUs.vue'
import WorkflowTimeline from './components/WorkflowTimeline.vue'
import PricingSection from './components/PricingSection.vue'
import CtaSection from './components/CtaSection.vue'
import TheFooter from './components/TheFooter.vue'
import { projects } from './data/projects'

const homeTitle = 'CamSolution | Independent Software Studio'
const projectSlug = ref(new URLSearchParams(window.location.search).get('project'))
const currentProject = computed(() => projects.find(project => project.slug === projectSlug.value))
const isProjectRoute = computed(() => projectSlug.value !== null)

watch(currentProject, project => {
  document.title = project ? `${project.title} | CamSolution` : homeTitle
}, { immediate: true })

function openProject(slug: string) {
  const url = new URL(window.location.href)
  url.searchParams.set('project', slug)
  url.hash = ''
  window.history.pushState({ projectSlug: slug }, '', url)
  projectSlug.value = slug
  window.scrollTo(0, 0)
}

function backToPortfolio() {
  const url = new URL(window.location.href)
  url.searchParams.delete('project')
  url.hash = 'portfolio'
  window.history.replaceState({}, '', url)
  projectSlug.value = null
  void nextTick(() => document.getElementById('portfolio')?.scrollIntoView())
}

function syncProjectFromLocation() {
  projectSlug.value = new URLSearchParams(window.location.search).get('project')
}

onMounted(() => window.addEventListener('popstate', syncProjectFromLocation))
onUnmounted(() => window.removeEventListener('popstate', syncProjectFromLocation))
</script>

<template>
  <div id="top" class="site-shell min-h-screen antialiased">
    <a class="skip-link" href="#main-content">Skip to content</a>
    <TheNavbar :project-page="isProjectRoute" />
    <main id="main-content" tabindex="-1">
      <ProjectDetail
        v-if="currentProject"
        :project="currentProject"
        @back="backToPortfolio"
      />
      <section v-else-if="isProjectRoute" class="section-pad project-detail">
        <div class="section-wrap">
          <p class="eyebrow">Project not found</p>
          <h1 class="project-detail-title display-serif">This project isn’t available.</h1>
          <a class="project-back-link" href="/#portfolio" @click.prevent="backToPortfolio">
            <UiIcon name="chevron-left" /> Back to selected work
          </a>
        </div>
      </section>
      <template v-else>
        <HeroSection />
        <WhyUs />
        <ServicesGrid />
        <CaseStudies @open-project="openProject" />
        <TechStack />
        <WorkflowTimeline />
        <PricingSection />
        <CtaSection />
      </template>
    </main>
    <TheFooter :project-page="isProjectRoute" />
  </div>
</template>

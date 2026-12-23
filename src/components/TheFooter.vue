<script setup lang="ts">
const props = defineProps<{ projectPage?: boolean }>()
const year = new Date().getFullYear()
const footerHref = (href: string) => props.projectPage ? `/${href}` : href
</script>

<template>
  <footer class="site-footer">
    <div class="section-wrap footer-main">
      <div class="footer-intro">
        <a :href="footerHref('#top')" class="brand" aria-label="CamSolution home">
          <img class="brand-mark" src="/images/camsolution-mark.svg" alt="" aria-hidden="true" width="40" height="40" />
          <span class="brand-name">CamSolution</span>
        </a>
        <p>Thoughtful digital products, built with clarity from first idea to launch.</p>
        <span class="footer-location">
          <span class="footer-location-dot" aria-hidden="true"></span>
          Phnom Penh, Cambodia · Remote projects
        </span>
      </div>
      <nav aria-label="Footer navigation">
        <h3>Explore</h3>
        <ul class="footer-links">
          <li><a :href="footerHref('#services')">Services</a></li>
          <li><a :href="footerHref('#portfolio')">Selected work</a></li>
          <li><a :href="footerHref('#process')">Our approach</a></li>
        </ul>
      </nav>
      <div id="contact" class="footer-contact">
        <h3>Start a conversation</h3>
        <div class="footer-links">
          <a class="footer-email" href="mailto:tola.dev001@gmail.com">
            tola.dev001@gmail.com <span aria-hidden="true">↗</span>
          </a>
          <a href="tel:+855887991349">+855 887 991 349</a>
        </div>
      </div>
    </div>
    <div class="section-wrap footer-bottom">
      <span>© {{ year }} CamSolution</span>
      <a :href="footerHref('#top')">Back to top <span aria-hidden="true">↑</span></a>
    </div>
  </footer>
</template>

<script setup lang="ts">
import UiIcon from './UiIcon.vue'
import { vReveal } from '../directives/reveal'
</script>

<template>
  <section id="about" class="section-pad about-section">
    <div class="section-wrap">
      <header v-reveal class="about-heading">
        <p class="eyebrow">About the founder</p>
        <h2 class="section-title display-serif">Building useful software, from idea to launch.</h2>
      </header>
      <div class="about-feature">
        <div class="founder-profile">
          <img
            class="founder-photo"
            src="/images/camsolution-founder.png"
            alt="Portrait of the CamSolution founder"
            width="96"
            height="96"
            loading="lazy"
          />
          <div>
            <p class="founder-title">Software Engineer · Full-Stack Developer · IT Specialist</p>
            <p class="founder-label">Founder, CamSolution</p>
          </div>
        </div>
        <div class="founder-bio">
          <p>
            I’m a results-driven Information Technology professional focused on building modern,
            high-performance web applications and scalable software systems. With a strong
            foundation in full-stack development and a passion for emerging technologies like AI,
            I bring complex backend architecture together with intuitive user experiences. I’m
            always learning and ready to solve the next big technical challenge.
          </p>
          <p>
            Outside of coding, I enjoy researching the tech field, designing in Figma, listening to
            tech podcasts, learning new tools, and participating in youth and leadership events.
          </p>
          <a href="#process" class="text-link">See our approach <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <div class="about-points">
        <article v-reveal class="about-point">
          <span class="icon-badge"><UiIcon name="checklist" /></span>
          <div><h3>Clear scope before code</h3><p>Agree on outcomes, constraints, and the first release before committing to a build.</p></div>
        </article>
        <article v-reveal="80" class="about-point">
          <span class="icon-badge"><UiIcon name="chat" /></span>
          <div><h3>Progress you can review</h3><p>Regular working demos make decisions concrete and reduce late surprises.</p></div>
        </article>
        <article v-reveal="160" class="about-point">
          <span class="icon-badge"><UiIcon name="layers" /></span>
          <div><h3>Built to be maintained</h3><p>Readable foundations and practical handover are part of the finished work.</p></div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>

import SiteHeader from "./components/SiteHeader.vue";
import SiteFooter from "./components/SiteFooter.vue";
import CelebrationSection from "./components/CelebrationSection.vue";
import ContactSection from "./components/ContactSection.vue";
import BackToTop from "./components/BackToTop.vue";
import { celebration as content } from "./content";
import { useScrollReveal } from "./useScrollReveal";

useScrollReveal();

</script>

<template>
  <a class="skip-link" href="#main">Пређи на садржај</a>
  <SiteHeader current="celebrations" :depth="1" />
  <main id="main" tabindex="-1">
    <section
      class="page-intro celebrations-intro section-space"
      aria-labelledby="celebrations-page-title"
    >
      <div class="wrap page-intro-copy">
        <p class="eyebrow">ПРОСЛАВЕ · ЕТНО СЕЛО ДУКАТ</p>
        <h1 id="celebrations-page-title">{{ content.pageTitle }}</h1>
        <p>{{ content.pageDescription }}</p>
      </div>
    </section>
    <CelebrationSection />
    <section class="celebrations-stay section-space" aria-labelledby="celebrations-stay-heading">
      <div class="wrap">
        <div class="celebrations-stay-copy" data-reveal>
          <h2 id="celebrations-stay-heading">{{ content.stay.title }}</h2>
          <p>{{ content.stay.description }}</p>
          <p><a class="text-link" href="/smestaj/">{{ content.stay.link }}</a></p>
        </div>
      </div>
    </section>
    <ContactSection />
  </main>
  <SiteFooter :depth="1" />
  <BackToTop />
</template>

<style scoped>
.celebrations-stay-copy { max-width: 900px; margin-inline: auto; }
.celebrations-stay-copy h2 { font-size: clamp(2.1rem, 4.2vw, 3.8rem); line-height: 1.08; }
.celebrations-stay-copy p { margin-top: 16px; }
</style>


<script setup>
import SiteHeader from "./components/SiteHeader.vue";
import SiteFooter from "./components/SiteFooter.vue";
import ContactSection from "./components/ContactSection.vue";
import BackToTop from "./components/BackToTop.vue";
import { copy, contactPage as page } from "./content";
import { useScrollReveal } from "./useScrollReveal";
useScrollReveal();
</script>

<template>
  <a class="skip-link" href="#main">{{ copy.skip }}</a>
  <SiteHeader current="contact" :depth="1" />
  <main id="main" tabindex="-1">
    <section
      class="page-intro contact-page-intro section-space"
      aria-labelledby="contact-page-title"
    >
      <div class="wrap page-intro-copy">
        <p class="eyebrow">КОНТАКТ · ЕТНО СЕЛО ДУКАТ</p>
        <h1 id="contact-page-title">{{ page.title }}</h1>
        <p>{{ page.description }}</p>
      </div>
    </section>
    <ContactSection detailed :heading="page.callTitle" :description="page.callDescription" />
  </main>
  <SiteFooter :depth="1" />
  <BackToTop />
</template>

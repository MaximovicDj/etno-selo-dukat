<script setup>
import SiteHeader from "./components/SiteHeader.vue";
import SiteFooter from "./components/SiteFooter.vue";
import RestaurantExperience from "./components/RestaurantExperience.vue";
import WednesdayOffer from "./components/WednesdayOffer.vue";
import ContactSection from "./components/ContactSection.vue";
import BackToTop from "./components/BackToTop.vue";
import { copy, restaurantPage as page } from "./content";
import { useScrollReveal } from "./useScrollReveal";
useScrollReveal();
</script>

<template>
  <a class="skip-link" href="#main">{{ copy.skip }}</a>
  <SiteHeader current="restaurant" :depth="1" />
  <main id="main" tabindex="-1">
    <RestaurantExperience />
    <section class="restaurant-visit section-space" aria-labelledby="restaurant-visit-heading">
      <div class="wrap">
        <div class="restaurant-visit-copy" data-reveal>
          <h2 id="restaurant-visit-heading">{{ page.visit.title }}</h2>
          <p>{{ page.visit.description }}</p>
          <h3>{{ page.visit.ambienceTitle }}</h3>
          <p>{{ page.visit.ambienceDescription }}</p>
          <p>{{ page.visit.celebrationsIntro }} <a class="text-link" href="/proslave/">{{ page.visit.celebrationsLink }}</a>.</p>
          <p>{{ page.visit.stayIntro }} <a class="text-link" href="/smestaj/">{{ page.visit.stayLink }}</a>.</p>
          <p>{{ page.visit.contactIntro }} <a class="text-link" href="/kontakt/">{{ page.visit.contactLink }}</a>.</p>
        </div>
      </div>
    </section>
    <WednesdayOffer :heading="page.offer.title" :confirmation-notice="page.offer.confirmationNotice" />
    <ContactSection :heading="page.reservations.title" :description="page.reservations.description" />
  </main>
  <SiteFooter :depth="1" />
  <BackToTop />
</template>

<style scoped>
.restaurant-visit-copy { max-width: 900px; margin-inline: auto; }
.restaurant-visit-copy h2 { font-size: clamp(2.1rem, 4.2vw, 3.8rem); line-height: 1.08; }
.restaurant-visit-copy h3 { margin-top: 28px; font-size: clamp(1.5rem, 3vw, 2rem); }
.restaurant-visit-copy p { margin-top: 16px; }
</style>

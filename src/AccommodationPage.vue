<script setup>
import { ref } from 'vue';
import SiteHeader from './components/SiteHeader.vue';
import SiteFooter from './components/SiteFooter.vue';
import VenueImage from './components/VenueImage.vue';
import { stayHeroSizes } from './imageSources';
import BackToTop from './components/BackToTop.vue';
import IconSymbol from './components/IconSymbol.vue';
import PhotoGallery from './components/PhotoGallery.vue';
import ImageLightbox from './components/ImageLightbox.vue';
import { accommodationPage as page, venue, copy, galleryImages, accommodationHeroImage, accommodationInquiryImage } from './content';
import { useScrollReveal } from './useScrollReveal';
useScrollReveal();
const selectedUnit = ref(null);
defineProps({ depth: { type: Number, default: 1 } });
</script>

<template>
  <a class="skip-link" href="#main">{{ copy.skip }}</a>
  <div id="pocetak">
    <SiteHeader current="stay" :depth="depth" />
  </div>
  <main id="main" class="accommodation-page" tabindex="-1">
    <section class="stay-hero section-space" aria-labelledby="stay-heading">
      <div class="wrap stay-hero-grid">
        <div class="stay-hero-copy" data-reveal>
          <p class="eyebrow">{{ page.eyebrow }}</p>
          <h1 id="stay-heading">{{ page.title }}</h1>
          <p class="stay-description">{{ page.description }}</p>
          <div class="stay-hero-actions">
            <span class="stay-price">
              <IconSymbol name="bed" /> {{ page.pricing.label }}
            </span>
            <a class="button button-dark" :href="venue.tel">
              {{ page.inquiry }}
              <IconSymbol name="phone" />
            </a>
          </div>
        </div>
        <VenueImage
          class="stay-hero-image"
          :image="accommodationHeroImage"
          :sizes="stayHeroSizes"
          eager
          data-reveal
        />
      </div>
    </section>

    <section id="magaze" class="stay-magaze section-space" aria-labelledby="magaze-heading">
      <div class="wrap">
        <header class="stay-section-heading" data-reveal>
          <p class="eyebrow">ДОМАЋИНСКИ ПРЕДАХ</p>
          <h2 id="magaze-heading">{{ page.unitsHeading }}</h2>
          <p>{{ page.unitsDescription }}</p>
        </header>
        <div class="magaza-cards" data-reveal>
          <article
            v-for="unit in page.units"
            :key="unit.number"
            class="magaza-card"
            :aria-labelledby="`magaza-${unit.number}`"
          >
            <button
              type="button"
              class="magaza-image-open"
              :aria-label="`Отвори галерију: ${unit.name}`"
              @click="selectedUnit = unit" aria-haspopup="dialog"
            >
              <VenueImage :image="unit.gallery[0]" />
              <span class="magaza-image-open-hint"><IconSymbol name="zoom-in" />Погледајте галерију</span>
            </button>
            <div class="magaza-copy">
              <h3 :id="`magaza-${unit.number}`">{{ unit.name }}<template v-if="unit.inPreparation"> – {{ page.preparationLabel }}</template></h3>
              <span v-if="unit.inPreparation" class="magaza-status">{{ page.preparationLabel }}</span>
              <p>{{ unit.description }}</p>
              <div class="magaza-card__actions">
                <button type="button" class="magaza-card__photos" aria-haspopup="dialog" :aria-label="`Отвори фотографије: ${unit.name}`" @click="selectedUnit = unit"><IconSymbol name="zoom-in" />Погледајте фотографије ({{ unit.gallery.length }})</button>
                <a v-if="!unit.inPreparation" class="button button-dark" :href="venue.tel" :aria-label="`${page.inquiry}: ${unit.name}`">{{ page.inquiry }}<IconSymbol name="phone" /></a>
              </div>
            </div>
          </article>
        </div>
        <div class="stay-facts" data-reveal aria-label="Информације о смештају">
          <div>
            <IconSymbol name="bed" />
            <strong>{{ page.pricing.label }}</strong>
            <span>{{ page.pricing.caption }}</span>
          </div>
          <div v-for="fact in page.facts" :key="fact.icon">
            <IconSymbol :name="fact.icon" />
            <strong>{{ fact.title }}</strong>
            <span>{{ fact.text }}</span>
          </div>
        </div>
      </div>
    </section>

    <section class="stay-details section-space" aria-labelledby="stay-nature-heading">
      <div class="wrap">
        <header class="stay-section-heading" data-reveal>
          <h2 id="stay-nature-heading">{{ page.nature.title }}</h2>
          <p>{{ page.nature.description }}</p>
        </header>
      </div>
    </section>

    <section
      class="stay-gallery section-space"
      aria-labelledby="stay-gallery-heading"
    >
      <div class="wrap">
        <header class="stay-section-heading" data-reveal>
          <p class="eyebrow">ДЕТАЉИ ИЗ НАШЕГ КУТКА</p>
          <h2 id="stay-gallery-heading">{{ page.gallery.title }}</h2>
          <p>{{ page.gallery.description }}</p>
        </header>
      </div>
        <PhotoGallery :images="galleryImages" :label="page.gallery.title" />
    </section>

    <section class="stay-details section-space" aria-labelledby="stay-information-heading">
      <div class="wrap">
        <div class="stay-section-heading" data-reveal>
          <h2 id="stay-information-heading">{{ page.beforeBooking.title }}</h2>
          <ul class="stay-booking-details">
            <li>{{ page.beforeBooking.availability }}</li>
            <li>{{ page.beforeBooking.equipment }}</li>
            <li>{{ page.beforeBooking.arrival }}</li>
          </ul>
          <p><a class="text-link" href="/kontakt/">{{ page.beforeBooking.contactLink }}<IconSymbol name="map-pin" /></a></p>
        </div>
      </div>
    </section>

    <section class="stay-inquiry section-space" aria-labelledby="inquiry-heading">
      <div class="wrap stay-inquiry-inner" data-reveal>
        <div class="stay-inquiry-copy">
          <p class="eyebrow">{{ page.reservation.eyebrow }}</p>
          <h2 id="inquiry-heading">{{ page.reservation.title }}</h2>
          <p>{{ page.reservation.description }}</p>
          <a class="button button-dark" :href="venue.tel">
            <IconSymbol name="phone" /> {{ venue.phone }}
          </a>
        </div>
        <VenueImage
          class="stay-inquiry-image"
          :image="accommodationInquiryImage"
        />
      </div>
    </section>

    <section class="stay-details section-space" aria-labelledby="stay-restaurant-heading">
      <div class="wrap">
        <header class="stay-section-heading" data-reveal>
          <h2 id="stay-restaurant-heading">{{ page.restaurant.title }}</h2>
          <p>{{ page.restaurant.description }}</p>
          <p><a class="text-link" href="/restoran/">{{ page.restaurant.link }}<IconSymbol name="utensils" /></a></p>
        </header>
      </div>
    </section>
  </main>
    <SiteFooter :depth="depth" />
  <BackToTop />
  <ImageLightbox :images="selectedUnit?.gallery || []" :open="!!selectedUnit" :label="selectedUnit?.name || 'Галерија смештаја'" @close="selectedUnit = null" />
</template>

<style scoped>
.stay-details .stay-section-heading > p {
  max-width: 680px;
  margin: 12px auto 0;
  line-height: 1.65;
}
.stay-booking-details {
  max-width: 680px;
  margin: 20px auto;
  padding-left: 1.25rem;
  text-align: left;
}
.stay-booking-details li + li { margin-top: 12px; }
</style>

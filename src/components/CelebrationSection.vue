<script setup>
import PhotoGallery from './PhotoGallery.vue';
import IconSymbol from './IconSymbol.vue';
import { celebration as content, celebrationGalleryImages as galleryImages, venue } from '../content';
</script>

<template>
  <section
    id="proslave"
    class="celebration-section section-space"
    aria-labelledby="celebration-heading"
  >
    <div class="wrap celebration-gallery-heading">
      <div class="celebration-copy">
        <p class="eyebrow">{{ content.eyebrow }}</p>
        <h2 id="celebration-heading">{{ content.title }}</h2>
        <p>{{ content.description }}</p>
      </div>
    </div>
    <PhotoGallery :images="galleryImages" :label="content.galleryTitle" eager />
    <div class="wrap">
      <div class="celebration-gallery-footer">
        <div>
          <p class="celebration-gallery-capacity">{{ content.title }}</p>
          <p class="celebration-gallery-menu">Мени прилагођавамо вашим жељама</p>
        </div>
        <a class="button button-dark" :href="venue.tel">{{ content.cta }}<IconSymbol name="phone" /></a>
      </div>
      <div
        class="celebration-pricing celebration-offer-board"
        aria-labelledby="pricing-heading"
      >
        <header class="offer-board-heading">
          <p class="offer-board-kicker">{{ content.pricingLead }}</p>
          <h2 id="pricing-heading">{{ content.pricingTitle }}</h2>
        </header>
        <p class="offer-board-kicker celebration-price-notice">{{ content.pricingNotice }}</p>

        <div class="drinks-included" role="group" aria-labelledby="drinks-heading">
          <div class="drinks-included-heading">
            <h3 id="drinks-heading">{{ content.drinksTitle }}</h3>
            <p class="drinks-kicker">{{ content.drinksLead }}</p>
          </div>
          <div class="drinks-grid">
            <div v-for="group in content.drinkGroups" :key="group.title">
              <h4>{{ group.title }}</h4>
              <p>{{ group.items.join(" · ") }}</p>
            </div>
          </div>
        </div>

        <div class="pricing-grid pricing-grid--menus">
          <article
            v-for="(pack, index) in content.packages"
            :key="pack.name"
            class="pricing-card menu-card"
            :style="{ '--package-color': pack.color }"
            :aria-labelledby="`package-${index}`"
          >
            <header class="package-header">
              <h3 :id="`package-${index}`">{{ pack.name }}</h3>
              <p>{{ content.menuIncluded }}</p>
            </header>
            <ul class="menu-items">
              <li v-for="item in pack.items" :key="item.title">
                <h4>{{ item.title }}</h4>
                <p v-if="item.description">{{ item.description }}</p>
              </li>
            </ul>
          </article>
        </div>

        <section class="menu-agreement" aria-labelledby="celebration-types-heading">
          <h2 id="celebration-types-heading">{{ content.typesTitle }}</h2>
          <p>{{ content.typesDescription }}</p>
        </section>

        <section class="menu-agreement" aria-labelledby="celebration-agreement-heading">
          <h2 id="celebration-agreement-heading">{{ content.agreementTitle }}</h2>
          <p>{{ content.organization }}</p>
          <p>{{ content.agreementText }}</p>
          <p>{{ content.restaurantIntro }} <a class="text-link" href="/restoran/">{{ content.restaurantLink }}</a>.</p>
          <p>{{ content.contactIntro }} <a class="text-link" href="/kontakt/">{{ content.contactLink }}</a>.</p>
          <strong>{{ content.agreementClosing }}</strong>
          <a :href="venue.tel">{{ venue.phone }}</a>
        </section>
      </div>
    </div>
  </section>
</template>

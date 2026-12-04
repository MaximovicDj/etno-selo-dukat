<script setup>

import { venue, copy, contactPage as page } from "../content";
import IconSymbol from "./IconSymbol.vue";
defineProps({
  heading: { type: String, default: '' },
  description: { type: String, default: '' },
  detailed: { type: Boolean, default: false },
});

</script>

<template>
  <section id="kontakt" class="contact-section section-space" aria-labelledby="contact-heading">
    <div class="wrap contact-grid">
      <div>
        <p class="eyebrow">{{ copy.practical.eyebrow }}</p>
        <h2 id="contact-heading">{{ heading || copy.practical.title }}</h2>
        <p class="contact-intro">{{ description || copy.practical.description }}</p>
        <div v-if="detailed" class="contact-direct">
          <p><a class="text-link" :href="venue.tel">{{ venue.phone }}<IconSymbol name="phone" /></a></p>
          <p><a class="text-link" :href="`mailto:${venue.email}`">{{ venue.email }}</a></p>
        </div>
        <div class="contact-details">
          <div :class="{ 'contact-detail-wide': detailed }">
            <component :is="detailed ? 'h2' : 'h3'" class="contact-detail-heading">{{ detailed ? page.addressTitle : copy.practical.address }}</component>
            <p>
              {{ venue.address }}<br />
              {{ venue.locality }}
            </p>
            <p v-if="detailed">{{ page.arrival }}</p>
          </div>
          <div v-if="!detailed">
            <h3>{{ copy.practical.phone }}</h3>
            <a :href="venue.tel">{{ venue.phone }}</a>
          </div>
          <div v-if="detailed" class="contact-detail-wide">
            <h2 class="contact-detail-heading">{{ page.reservationsTitle }}</h2>
            <p>{{ page.reservationsDescription }}</p>
            <p>Пре позива погледајте <a class="text-link" href="/restoran/">{{ page.restaurantLink }}</a>, <a class="text-link" href="/smestaj/">{{ page.accommodationLink }}</a> и <a class="text-link" href="/proslave/">{{ page.celebrationsLink }}</a>.</p>
          </div>
          <div class="hours">
            <component :is="detailed ? 'h2' : 'h3'" class="contact-detail-heading">{{ copy.practical.hours }}</component>
            <dl v-if="venue.hours.verified && venue.hours.schedule.length">
              <div v-for="entry in venue.hours.schedule" :key="entry.label">
                <dt>{{ entry.label }}</dt>
                <dd>{{ entry.opens === entry.closes ? 'Затворено' : `${entry.opens}–${entry.closes}` }}</dd>
              </div>
            </dl>
            <p v-else class="hours-notice">
              {{ venue.hours.notice }}
            </p>
          </div>
        </div>
      </div>
      <div class="location-panel">
        <div class="location-art" aria-hidden="true">
          <span class="map-ring ring-one"></span>
          <span class="map-ring ring-two"></span>
          <span class="map-road road-one"></span>
          <span class="map-road road-two"></span>
          <span class="map-road road-three"></span>
          <span class="map-marker">Д</span>
          <span class="map-town">МИСЛОЂИН</span>
        </div>
        <div class="location-card">
          <p class="eyebrow">{{ copy.practical.mapLabel }}</p>
          <h3>{{ copy.practical.map }}</h3>
          <p>{{ copy.practical.note }}</p>
          <a
            class="button button-dark"
            :href="venue.directions"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ copy.practical.mapLink }}
            <IconSymbol name="map-pin" />
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-direct { margin-top: 20px; }
.contact-direct p + p,
.contact-detail-wide p + p { margin-top: 12px; }
.contact-detail-wide { grid-column: 1 / -1; }
.contact-details .contact-detail-heading {
  font-family: inherit;
  text-transform: uppercase;
  font-size: 0.6rem;
  letter-spacing: 0.15em;
  font-weight: 700;
  margin-bottom: 9px;
}
</style>

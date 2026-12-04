<script setup>

import BrandMark from "./BrandMark.vue";
import IconSymbol from "./IconSymbol.vue";
import { copy, venue } from "../content";

const props = defineProps({
  depth: { type: Number, default: 0 },
  homeHref: { type: String, default: '' } }
);

const home = () => props.homeHref || (props.depth ? "../" : "./");
// Reuse the prerendered year during hydration, even across New Year or time zones.
// A fresh build updates the static year; a non-prerendered dev page uses UTC.
const renderedYear = typeof document === 'undefined' ? null
  : document.querySelector('[data-copyright-year]')?.getAttribute('data-copyright-year');
const copyrightYear = /^\d{4}$/.test(renderedYear || '') ? renderedYear : String(new Date().getUTCFullYear());

</script>

<template>
  <footer class="site-footer">
    <div class="wrap footer-main">
      <div>
        <a :href="home()" :aria-label="`${venue.name} — почетак`">
          <BrandMark />
        </a>
        <p>{{ copy.footer.tagline }}</p>
        <p class="footer-contact">
          <a :href="venue.directions" target="_blank" rel="noopener noreferrer">{{ venue.address }}, {{ venue.locality }}</a><br />
          <a :href="venue.tel">{{ venue.phone }}</a>
        </p>
      </div>
      <div class="footer-socials">
        <a
          class="text-link"
          :href="venue.instagram"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ copy.footer.instagram }}
          <IconSymbol name="arrow-up-right" />
        </a>
        <a
          class="text-link"
          :href="venue.tiktok"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ copy.footer.tiktok }}
          <IconSymbol name="arrow-up-right" />
        </a>
      </div>
    </div>
    <p class="wrap footer-description" lang="sr-Latn">{{ venue.nameLatin }} — restoran domaće kuhinje, sala za proslave i smeštaj u prirodi. {{ venue.localityNameLatin }} kod Obrenovca, blizu Beograda.</p>
    <div class="wrap footer-bottom">
      <span :data-copyright-year="copyrightYear">© {{ copyrightYear }} {{ venue.name }}</span>
      <span>{{ venue.location }}</span>
      <span class="footer-credit">
        {{ copy.footer.credit.label }}:
        <a :href="copy.footer.credit.url" target="_blank" rel="noopener noreferrer">{{ copy.footer.credit.name }}</a>
      </span>
    </div>
  </footer>
</template>

<style scoped>
.site-footer .footer-contact {
  font-family: inherit;
  font-style: normal;
  font-size: 0.8rem;
  line-height: 1.7;
}
.footer-contact a:hover,
.footer-contact a:focus-visible { text-decoration: underline; }
.site-footer .text-link:hover,
.site-footer .text-link:focus-visible { color: #fff; }
.site-footer a:focus-visible { outline-color: #e5bd78; }
.site-footer .footer-description {
  margin-block: 24px;
  font-family: inherit;
  font-style: normal;
  font-size: 0.85rem;
  line-height: 1.7;
}
</style>

<script setup>
import ResponsiveImage from './ResponsiveImage.vue';
import { venue } from '../content';
</script>

<template>
  <span class="brand">
    <ResponsiveImage
      class="brand-logo"
      source="images/dukat-logo-enhanced.png"
      sizes="(max-width: 599px) 64px, 74px"
      eager
      :alt="venue.name"
    />
    <span class="brand-words">
      <span class="brand-small">ЕТНО СЕЛО</span>
      <span class="brand-name">ДУКАТ</span>
    </span>
  </span>
</template>

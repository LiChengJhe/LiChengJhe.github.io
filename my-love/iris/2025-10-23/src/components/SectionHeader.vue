<template>
  <header class="section-header" :class="{ 'section-header--compact': compact }">
    <span class="eyebrow">{{ eyebrow }}</span>
    <h2 :id="headingId">{{ title }}</h2>
    <p v-if="subtitle">{{ subtitle }}</p>
    <slot />
  </header>
</template>

<script setup>
defineProps({
  eyebrow: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  subtitle: {
    type: String,
    default: ''
  },
  headingId: {
    type: String,
    default: undefined
  },
  compact: {
    type: Boolean,
    default: false
  }
});
</script>

<style scoped>
.section-header--compact {
  margin-bottom: 0;
}
</style>

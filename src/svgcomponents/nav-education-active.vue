<template>
  <svg viewBox="0 0 26 28">
    <defs>
      <linearGradient x1="84.356%" x2="19.868%" y1="9.81%" y2="75.254%">
        <stop offset="0%" stop-color="#218AFF" />
        <stop offset="100%" stop-color="#6C3FFE" />
      </linearGradient>
      <linearGradient x1="84.356%" x2="19.868%" y1="49.653%" y2="50.218%">
        <stop offset="0%" stop-color="#218AFF" />
        <stop offset="100%" stop-color="#6C3FFE" />
      </linearGradient>
    </defs>
    <g fill="none" fill-rule="nonzero">
      <path
        d="M12.575 9.614C11.033 9.4 9.88 8.064 10.119 6.51c.183-1.198 1.244-2.17 2.523-2.313 1.768-.198 3.27 1.096 3.27 2.718 0 1.375-1.081 2.502-2.487 2.698v13.055c0 .581.759.863 1.178.434l11.04-11.29c.272-.278.397-.651.346-1.026l-1.307-9.675C24.596.476 24.02 0 23.339 0H2.66C1.98 0 1.404.476 1.32 1.112L.01 10.787c-.05.375.077.751.348 1.03L11.395 23.1c.419.428 1.18.15 1.18-.432V9.614Z"
        transform="translate(0 .222)"
        :fill="color || 'currentColor'"
      />
      <path
        d="M23.394 26.897H3.503c-.45 0-.813-.326-.813-.728v-.337c0-.403.364-.729.813-.729h19.89c.45 0 .814.326.814.729v.337c0 .402-.364.728-.813.728"
        transform="translate(0 .222)"
        :fill="color || 'currentColor'"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'NavEducationActive',
  props: ['color'],
})
</script>

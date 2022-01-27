<template>
  <svg viewBox="0 0 26 27">
    <defs>
      <linearGradient x1="84.356%" x2="19.868%" y1="10.873%" y2="74.586%">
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
        d="M22 0a4 4 0 0 1 4 4v15a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4h18Zm-2.076 7.844-3.439 3.465-3.584-2.6a2 2 0 0 0-2.636.255l-4.996 5.354a1 1 0 0 0 1.462 1.364l4.996-5.354 3.584 2.6a2 2 0 0 0 2.594-.21l3.439-3.465a1 1 0 1 0-1.42-1.409Z"
        :fill="color || 'currentColor'"
      />
      <path
        d="M23.394 26.897H3.503c-.45 0-.813-.326-.813-.728v-.337c0-.403.364-.729.813-.729h19.89c.45 0 .814.326.814.729v.337c0 .402-.364.728-.813.728"
        :fill="color || 'currentColor'"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'NavExhibitionActive',
  props: ['color'],
})
</script>

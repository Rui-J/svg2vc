<template>
  <svg viewBox="0 0 16 16">
    <defs>
      <linearGradient x1="50%" x2="50%" y1="2.061%" y2="99.181%">
        <stop offset="0%" stop-color="#F87F41" />
        <stop offset="100%" stop-color="#D72D2D" />
      </linearGradient>
    </defs>
    <path
      fill-rule="evenodd"
      d="M1482.441 532.14a1 1 0 0 1 .44.44l6.87 13.534a1 1 0 0 1-.891 1.452h-13.742a1 1 0 0 1-.892-1.452l6.871-13.535a1 1 0 0 1 1.344-.439Zm-.56 11.901a.881.881 0 1 0 0 1.763.881.881 0 0 0 0-1.763Zm0-8.393a.881.881 0 0 0-.881.882v5.749l.007.11a.881.881 0 0 0 1.755-.11v-5.75l-.006-.11a.881.881 0 0 0-.875-.77Z"
      transform="translate(-1474 -532)"
      :fill="color || 'currentColor'"
    />
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'MessageSigns',
  props: ['color'],
})
</script>

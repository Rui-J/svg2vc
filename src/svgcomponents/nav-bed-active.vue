<template>
  <svg viewBox="0 0 26 28">
    <defs>
      <linearGradient x1="80.574%" x2="23.185%" y1="0%" y2="81.418%">
        <stop offset="0%" stop-color="#218AFF" />
        <stop offset="100%" stop-color="#6C3FFE" />
      </linearGradient>
    </defs>
    <path
      fill-rule="nonzero"
      d="M1.661 0c.918 0 1.662.744 1.662 1.661L3.322 16h18.826V7.661a1.661 1.661 0 0 1 3.323 0V27h-3.323v-4H3.322v4H0V1.661C0 .744.744 0 1.661 0Zm18.392 6a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H5.335a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h14.718Z"
      transform="translate(0 .444)"
      :fill="color || 'currentColor'"
    />
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'NavBedActive',
  props: ['color'],
})
</script>

<template>
  <svg viewBox="0 0 40 40">
    <g fill="none" fill-rule="nonzero">
      <g transform="translate(4 2)">
        <use xlink:href="#top-sea-a" fill="#000" filter="url(#top-sea-b)" />
        <use xlink:href="#top-sea-a" fill="url(#top-sea-c)" />
        <use xlink:href="#top-sea-a" fill="#000" filter="url(#top-sea-d)" />
      </g>
      <path
        fill="#FFF"
        d="m20.06 9.333 5.407 6.287c.66.68.677 1.798.038 2.498-.639.701-1.692.72-2.351.04l-1.141-1.439v8.23c0 .903-.813 1.644-1.846 1.712l-.157.006c-1.106 0-2.003-.77-2.003-1.718l-.001-8.233-1.197 1.463a1.591 1.591 0 0 1-2.241.05l-.11-.11a1.845 1.845 0 0 1 .058-2.498l5.544-6.288Z"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'TopSea',
  props: ['color'],
})
</script>

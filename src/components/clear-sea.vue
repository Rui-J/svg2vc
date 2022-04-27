<template>
  <svg viewBox="0 0 43 43">
    <g fill="none" fill-rule="evenodd">
      <g fill-rule="nonzero" transform="translate(1)">
        <use xlink:href="#clear-sea-a" fill="#000" filter="url(#clear-sea-b)" />
        <use xlink:href="#clear-sea-a" fill="url(#clear-sea-c)" />
        <use xlink:href="#clear-sea-a" fill="#000" filter="url(#clear-sea-d)" />
      </g>
      <g transform="translate(12.588 8.882)">
        <use xlink:href="#clear-sea-e" fill="#000" filter="url(#clear-sea-f)" />
        <use xlink:href="#clear-sea-e" fill="#FFF" />
      </g>
      <g fill="#FFF" transform="translate(5 4)">
        <circle cx="1.5" cy="10.5" r="1.5" />
        <rect width="3" height="7" rx="1.5" />
      </g>
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'ClearSea',
  props: ['color'],
})
</script>

<template>
  <svg viewBox="0 0 43 43">
    <g fill="none" fill-rule="evenodd">
      <g fill-rule="nonzero" transform="translate(1)">
        <use xlink:href="#fold-sea-a" fill="#000" filter="url(#fold-sea-b)" />
        <use xlink:href="#fold-sea-a" fill="url(#fold-sea-c)" />
        <use xlink:href="#fold-sea-a" fill="#000" filter="url(#fold-sea-d)" />
      </g>
      <g transform="translate(1)">
        <use xlink:href="#fold-sea-e" fill="#000" filter="url(#fold-sea-f)" />
        <use xlink:href="#fold-sea-e" fill="#FFF" />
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
  name: 'FoldSea',
  props: ['color'],
})
</script>

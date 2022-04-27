<template>
  <svg viewBox="0 0 43 43">
    <g fill="none" fill-rule="evenodd">
      <g fill-rule="nonzero" transform="translate(1)">
        <use
          xlink:href="#unfold-sea-a"
          fill="#000"
          filter="url(#unfold-sea-b)"
        />
        <use xlink:href="#unfold-sea-a" fill="url(#unfold-sea-c)" />
        <use
          xlink:href="#unfold-sea-a"
          fill="#000"
          filter="url(#unfold-sea-d)"
        />
      </g>
      <g transform="translate(1)">
        <use
          xlink:href="#unfold-sea-e"
          fill="#000"
          filter="url(#unfold-sea-f)"
        />
        <use xlink:href="#unfold-sea-e" fill="#FFF" />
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
  name: 'UnfoldSea',
  props: ['color'],
})
</script>

<template>
  <svg viewBox="0 0 38 38">
    <g fill="none" fill-rule="evenodd" transform="translate(-457 -97)">
      <use xlink:href="#more-sea-a" fill="#000" filter="url(#more-sea-b)" />
      <use xlink:href="#more-sea-a" fill="#AFD0FF" />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'MoreSea',
  props: ['color'],
})
</script>

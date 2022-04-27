<template>
  <svg viewBox="0 0 38 38">
    <g fill="none" fill-rule="evenodd" transform="translate(-1843 -97)">
      <use
        xlink:href="#history-sea-a"
        fill="#000"
        filter="url(#history-sea-b)"
      />
      <use xlink:href="#history-sea-a" fill="#AFD0FF" />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'HistorySea',
  props: ['color'],
})
</script>

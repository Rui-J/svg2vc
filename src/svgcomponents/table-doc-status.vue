<template>
  <svg viewBox="0 0 16 18">
    <defs>
      <linearGradient x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#5286F7" />
        <stop offset="100%" stop-color="#5150E0" />
      </linearGradient>
    </defs>
    <g fill="none" fill-rule="evenodd">
      <path
        d="M13.999 0a2 2 0 0 1 2 2v8.224a5.452 5.452 0 0 0-4.14-1.877c-2.977 0-5.39 2.336-5.39 5.217 0 1.872 1.018 3.514 2.548 4.434H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2h11.999Z"
        :fill="color || 'currentColor'"
      />
      <circle cx="11.75" cy="13.75" r="4.25" :fill="color || 'currentColor'" />
      <path
        d="M4.974 9.356h-2.45a.591.591 0 0 0 0 1.182h2.45a.591.591 0 0 0 0-1.182ZM7.699 6.633H2.524a.591.591 0 1 0 0 1.18h5.175a.591.591 0 1 0 0-1.18ZM9.516 3.908H2.524a.592.592 0 0 0 0 1.18h6.99a.591.591 0 0 0 .002-1.18ZM9.5 16.2v-1.319l3.757-3.681 1.243 1.218-3.653 3.782z"
        :fill="color || 'currentColor'"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'TableDocStatus',
  props: ['color'],
})
</script>

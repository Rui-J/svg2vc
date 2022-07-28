<template>
  <svg viewBox="0 0 20 15">
    <path
      fill="url(#arrow-right-2-a)"
      fill-rule="nonzero"
      d="m13.53 10.554 6.39 7.518-6.442 6.374h-3.356a1 1 0 0 1 0-2h2.534l4.54-4.492-4.592-5.4h-2.482a1 1 0 1 1 0-2h3.407Zm-9.123 0 6.392 7.518-6.443 6.374H1a1 1 0 0 1 0-2h2.534l4.54-4.492-4.591-5.4H1a1 1 0 1 1 0-2h3.407Z"
      transform="translate(0 -10)"
    />
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'ArrowRight2',
  props: ['color'],
})
</script>

<template>
  <svg viewBox="0 0 13 13">
    <g
      fill-rule="nonzero"
      stroke-width=".2"
      :fill="color || 'currentColor'"
      :stroke="color || 'currentColor'"
    >
      <path
        d="M6.776.3c-3.312 0-6 2.688-6 6s2.688 6 6 6 6-2.688 6-6-2.688-6-6-6Zm0 11.04a5.04 5.04 0 1 1 0-10.08 5.04 5.04 0 1 1 0 10.08Z"
      />
      <path
        d="M5.576 8.22a.481.481 0 0 1-.48-.48V4.86c0-.264.216-.48.48-.48s.48.216.48.48v2.88c0 .264-.216.48-.48.48Zm2.4 0a.481.481 0 0 1-.48-.48V4.86c0-.264.216-.48.48-.48s.48.216.48.48v2.88c0 .264-.216.48-.48.48Z"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'StatePaused',
  props: ['color'],
})
</script>

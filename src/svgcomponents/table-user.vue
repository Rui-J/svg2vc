<template>
  <svg viewBox="0 0 16 16">
    <defs>
      <linearGradient x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#5286F7" />
        <stop offset="100%" stop-color="#5150E0" />
      </linearGradient>
    </defs>
    <path
      fill-rule="evenodd"
      d="m14.645 12.422-3.544-1.366s-.678-.273-.938-.522c-.156-.174-.156-.546 0-1.043.156-.497 1.954-2.51 1.954-4.348C12.117 2.31 10.241 0 7.947 0 5.63 0 3.78 2.31 3.78 5.143c0 1.764 1.615 3.85 1.824 4.248.208.373.156.97 0 1.143-.235.273-1.095.522-1.095.522L1.33 12.472C.573 12.745 0 13.441 0 14.236v.373C0 15.479.704 16 1.564 16h12.872c.86 0 1.564-.522 1.564-1.391v-.373c-.026-.82-.6-1.54-1.355-1.814"
      :fill="color || 'currentColor'"
    />
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'TableUser',
  props: ['color'],
})
</script>

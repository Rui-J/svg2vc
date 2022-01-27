<template>
  <svg viewBox="0 0 18 18">
    <defs>
      <linearGradient x1="50%" x2="50%" y1="2.061%" y2="99.181%">
        <stop offset="0%" stop-color="#F87F41" />
        <stop offset="100%" stop-color="#D72D2D" />
      </linearGradient>
      <linearGradient x1="50%" x2="50%" y1="2.061%" y2="99.181%">
        <stop offset="0%" stop-color="#F87F41" />
        <stop offset="100%" stop-color="#D72D2D" />
      </linearGradient>
      <linearGradient x1="50%" x2="50%" y1="2.061%" y2="99.181%">
        <stop offset="0%" stop-color="#F87F41" />
        <stop offset="100%" stop-color="#D72D2D" />
      </linearGradient>
    </defs>
    <g fill="none" fill-rule="evenodd">
      <path
        d="M9 6c0 .551.406 1 .91 1h6.18c.502 0 .91-.446.91-1 0-.551-.406-1-.91-1H9.908C9.406 5.002 9 5.449 9 6Z"
        :fill="color || 'currentColor'"
      />
      <path
        d="M16.78 15.419a.813.813 0 0 0 .079-.204c.091-.332.141-.682.141-1.045 0-2.126-1.683-3.85-3.759-3.85-1.76 0-3.24 1.243-3.648 2.918-2.324-1.063-4.127-3.12-4.882-5.652 1.614-.432 2.806-1.934 2.806-3.725v-.035C7.517 1.714 5.844 0 3.782 0 3.26 0 2.765.11 2.314.307a3.858 3.858 0 0 0-2.31 3.72C.002 4.122 0 4.216 0 4.31 0 11.881 5.995 18 13.388 18c.056 0 .11-.004.164-.004a.673.673 0 0 0 .19-.033c1.419-.192 2.584-1.198 3.039-2.544Z"
        :fill="color || 'currentColor'"
      />
      <path
        d="m16.977 5.61.02.05a.997.997 0 0 1 .043.517l-.002.015a1.002 1.002 0 0 1-.286.526l.065-.07-.054.06-2.003 2a1 1 0 0 1-1.413-1.416l1.305-1.304-1.317-1.359a1 1 0 0 1-.062-1.32l.084-.094a1 1 0 0 1 1.414.022l2.003 2.067.037.04-.047-.05a1.01 1.01 0 0 1 .207.303l.006.013Z"
        :fill="color || 'currentColor'"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'MessageCall',
  props: ['color'],
})
</script>

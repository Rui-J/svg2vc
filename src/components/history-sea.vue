<template>
  <svg viewBox="0 0 38 38">
    <defs>
      <filter
        id="history-sea-b"
        width="164.3%"
        height="164.3%"
        x="-32.1%"
        y="-21.4%"
        filterUnits="objectBoundingBox"
      >
        <feOffset dy="3" in="SourceAlpha" result="shadowOffsetOuter1" />
        <feGaussianBlur
          in="shadowOffsetOuter1"
          result="shadowBlurOuter1"
          stdDeviation="2.5"
        />
        <feColorMatrix
          in="shadowBlurOuter1"
          values="0 0 0 0 0.0012235542 0 0 0 0 0.33611232 0 0 0 0 0.792131065 0 0 0 1 0"
        />
      </filter>
      <path
        id="history-sea-a"
        d="M1862 99c7.732 0 14 6.268 14 14s-6.268 14-14 14-14-6.268-14-14 6.268-14 14-14Zm-.438 6.57a1 1 0 0 0-1 1v7.672a1 1 0 0 0 .278.691l4.375 4.579a1 1 0 0 0 1.445-1.382l-4.098-4.288v-7.271a1 1 0 0 0-1-1Z"
      />
    </defs>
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

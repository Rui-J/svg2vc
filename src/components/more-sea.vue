<template>
  <svg viewBox="0 0 38 38">
    <defs>
      <filter
        id="more-sea-b"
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
        id="more-sea-a"
        d="M476 99c7.732 0 14 6.268 14 14s-6.268 14-14 14-14-6.268-14-14 6.268-14 14-14Zm-7.299 11.658a2.625 2.625 0 1 0 0 5.25 2.625 2.625 0 0 0 0-5.25Zm7.631-.03a2.625 2.625 0 1 0 0 5.25 2.625 2.625 0 0 0 0-5.25Zm7.55-.031a2.625 2.625 0 1 0 0 5.25 2.625 2.625 0 0 0 0-5.25Z"
      />
    </defs>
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

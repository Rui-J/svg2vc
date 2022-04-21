<template>
  <svg viewBox="0 0 43 43">
    <defs>
      <filter
        id="clear-sea-b"
        width="133.3%"
        height="133.3%"
        x="-16.7%"
        y="-11.9%"
        filterUnits="objectBoundingBox"
      >
        <feOffset dy="2" in="SourceAlpha" result="shadowOffsetOuter1" />
        <feGaussianBlur
          in="shadowOffsetOuter1"
          result="shadowBlurOuter1"
          stdDeviation="2"
        />
        <feColorMatrix
          in="shadowBlurOuter1"
          values="0 0 0 0 0 0 0 0 0 0.51372549 0 0 0 0 0.917647059 0 0 0 0.533368731 0"
        />
      </filter>
      <filter
        id="clear-sea-d"
        width="123.8%"
        height="123.8%"
        x="-11.9%"
        y="-7.1%"
        filterUnits="objectBoundingBox"
      >
        <feOffset dy="-2" in="SourceAlpha" result="shadowOffsetInner1" />
        <feComposite
          in="shadowOffsetInner1"
          in2="SourceAlpha"
          k2="-1"
          k3="1"
          operator="arithmetic"
          result="shadowInnerInner1"
        />
        <feColorMatrix
          in="shadowInnerInner1"
          values="0 0 0 0 0.033599265 0 0 0 0 0.312779291 0 0 0 0 0.687375276 0 0 0 1 0"
        />
      </filter>
      <filter
        id="clear-sea-f"
        width="172%"
        height="163%"
        x="-36%"
        y="-22.5%"
        filterUnits="objectBoundingBox"
      >
        <feOffset dy="2" in="SourceAlpha" result="shadowOffsetOuter1" />
        <feGaussianBlur
          in="shadowOffsetOuter1"
          result="shadowBlurOuter1"
          stdDeviation="2"
        />
        <feColorMatrix
          in="shadowBlurOuter1"
          values="0 0 0 0 0 0 0 0 0 0.301474017 0 0 0 0 0.790524248 0 0 0 1 0"
        />
      </filter>
      <path
        id="clear-sea-a"
        d="M0 0h22c11.046 0 20 8.954 20 20v22H24C10.745 42 0 31.255 0 18V0Z"
      />
      <path
        id="clear-sea-e"
        d="M6.03 3.706V0h7.367v3.706h5.525v5.559H.505v-5.56h12.892H6.03Zm9.208 18.53v-5.56h-1.841v5.56h-2.763v-5.56H8.792v5.56H6.03v-5.56H4.188v5.56H0l.505-1.919v-9.2h18.417v9.31l.534 1.808h-4.218Z"
      />
      <linearGradient id="clear-sea-c" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#79B3FF" />
        <stop offset="100%" stop-color="#005EDE" />
      </linearGradient>
    </defs>
    <g fill="none" fill-rule="evenodd">
      <g fill-rule="nonzero" transform="translate(1)">
        <use xlink:href="#clear-sea-a" fill="#000" filter="url(#clear-sea-b)" />
        <use xlink:href="#clear-sea-a" fill="url(#clear-sea-c)" />
        <use xlink:href="#clear-sea-a" fill="#000" filter="url(#clear-sea-d)" />
      </g>
      <g transform="translate(12.588 8.882)">
        <use xlink:href="#clear-sea-e" fill="#000" filter="url(#clear-sea-f)" />
        <use xlink:href="#clear-sea-e" fill="#FFF" />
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
  name: 'ClearSea',
  props: ['color'],
})
</script>

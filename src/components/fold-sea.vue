<template>
  <svg viewBox="0 0 43 43">
    <defs>
      <filter
        id="fold-sea-b"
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
        id="fold-sea-d"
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
        id="fold-sea-f"
        width="193.3%"
        height="164.5%"
        x="-46.7%"
        y="-23%"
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
        id="fold-sea-a"
        d="M0 0h22c11.046 0 20 8.954 20 20v22H20C8.954 42 0 33.046 0 22V0Z"
      />
      <path
        id="fold-sea-e"
        d="M19.4 25.381a2.5 2.5 0 0 1 3.2 0l5.36 4.467a1.5 1.5 0 0 1-1.92 2.304l-5.04-4.2-5.04 4.2a1.5 1.5 0 0 1-1.92-2.304Zm8.752-14.04a1.5 1.5 0 0 1-.192 2.113l-5.36 4.467a2.5 2.5 0 0 1-3.2 0l-5.36-4.467a1.5 1.5 0 0 1 1.92-2.305l5.04 4.2 5.04-4.2a1.5 1.5 0 0 1 2.112.192Z"
      />
      <linearGradient id="fold-sea-c" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#79B3FF" />
        <stop offset="100%" stop-color="#005EDE" />
      </linearGradient>
    </defs>
    <g fill="none" fill-rule="evenodd">
      <g fill-rule="nonzero" transform="translate(1)">
        <use xlink:href="#fold-sea-a" fill="#000" filter="url(#fold-sea-b)" />
        <use xlink:href="#fold-sea-a" fill="url(#fold-sea-c)" />
        <use xlink:href="#fold-sea-a" fill="#000" filter="url(#fold-sea-d)" />
      </g>
      <g transform="translate(1)">
        <use xlink:href="#fold-sea-e" fill="#000" filter="url(#fold-sea-f)" />
        <use xlink:href="#fold-sea-e" fill="#FFF" />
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
  name: 'FoldSea',
  props: ['color'],
})
</script>

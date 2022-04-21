<template>
  <svg viewBox="0 0 42 42">
    <defs>
      <linearGradient
        id="add-sea-c"
        x1="6.045%"
        x2="94.371%"
        y1="-3.284%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#0662E0" />
        <stop offset="100%" stop-color="#0561E0" />
      </linearGradient>
      <linearGradient
        id="add-sea-d"
        x1="1.911%"
        x2="102.68%"
        y1="0%"
        y2="103.957%"
      >
        <stop offset="0%" stop-color="#74AFFE" />
        <stop offset="100%" stop-color="#015FDE" />
      </linearGradient>
      <filter
        id="add-sea-b"
        width="173.3%"
        height="173.3%"
        x="-36.7%"
        y="-30%"
        filterUnits="objectBoundingBox"
      >
        <feMorphology
          in="SourceAlpha"
          operator="dilate"
          radius="1"
          result="shadowSpreadOuter1"
        />
        <feOffset dy="2" in="shadowSpreadOuter1" result="shadowOffsetOuter1" />
        <feGaussianBlur
          in="shadowOffsetOuter1"
          result="shadowBlurOuter1"
          stdDeviation="3"
        />
        <feComposite
          in="shadowBlurOuter1"
          in2="SourceAlpha"
          operator="out"
          result="shadowBlurOuter1"
        />
        <feColorMatrix
          in="shadowBlurOuter1"
          values="0 0 0 0 0.0543489746 0 0 0 0 0.349513961 0 0 0 0 0.754921291 0 0 0 1 0"
        />
      </filter>
      <circle id="add-sea-a" cx="15" cy="15" r="15" />
    </defs>
    <g fill="none" fill-rule="evenodd">
      <g transform="translate(6 4)">
        <use xlink:href="#add-sea-a" fill="#000" filter="url(#add-sea-b)" />
        <use
          xlink:href="#add-sea-a"
          fill="#C6DEFF"
          stroke="url(#add-sea-c)"
          stroke-width="2"
        />
      </g>
      <path
        stroke="url(#add-sea-d)"
        stroke-linecap="round"
        stroke-width="4"
        d="M.324 9.271 9.022.442M.324.26l8.698 8.828"
        transform="rotate(45 -4.514 32.041)"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'AddSea',
  props: ['color'],
})
</script>

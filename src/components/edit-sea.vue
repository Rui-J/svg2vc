<template>
  <svg viewBox="0 0 42 42">
    <defs>
      <linearGradient
        id="edit-sea-c"
        x1="6.045%"
        x2="94.371%"
        y1="-3.284%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#0662E0" />
        <stop offset="100%" stop-color="#0561E0" />
      </linearGradient>
      <linearGradient
        id="edit-sea-d"
        x1="74.145%"
        x2="0%"
        y1="46.041%"
        y2="55.697%"
      >
        <stop offset="0%" stop-color="#74AFFE" />
        <stop offset="100%" stop-color="#015FDE" />
      </linearGradient>
      <linearGradient id="edit-sea-e" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#74AFFE" />
        <stop offset="100%" stop-color="#015FDE" />
      </linearGradient>
      <filter
        id="edit-sea-b"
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
      <circle id="edit-sea-a" cx="15" cy="15" r="15" />
    </defs>
    <g fill="none" fill-rule="evenodd">
      <g transform="translate(6 4)">
        <use xlink:href="#edit-sea-a" fill="#000" filter="url(#edit-sea-b)" />
        <use
          xlink:href="#edit-sea-a"
          fill="#C6DEFF"
          stroke="url(#edit-sea-c)"
          stroke-width="2"
        />
      </g>
      <g fill-rule="nonzero">
        <path
          fill="url(#edit-sea-d)"
          d="M15.373 3.924a1 1 0 0 1 .116 1.993l-.116.007H5.446a1 1 0 0 1-.117-1.994l.117-.006h9.927Z"
          transform="rotate(-45 30.084 -5.312)"
        />
        <path
          fill="url(#edit-sea-e)"
          d="M8.945.086a1 1 0 0 1 .116 1.993l-.116.007H2v11h11v-5.5a1 1 0 0 1 1.993-.117l.007.117v5.5a2 2 0 0 1-1.85 1.994l-.15.006H2a2 2 0 0 1-1.995-1.85L0 13.085v-11A2 2 0 0 1 1.85.09L2 .086h6.945Z"
          transform="translate(13 10.914)"
        />
      </g>
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'EditSea',
  props: ['color'],
})
</script>

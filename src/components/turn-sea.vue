<template>
  <svg viewBox="0 0 43 43">
    <defs>
      <filter
        id="turn-sea-b"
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
        id="turn-sea-d"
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
      <filter id="turn-sea-e" color-interpolation-filters="auto">
        <feColorMatrix
          in="SourceGraphic"
          values="0 0 0 0 1.000000 0 0 0 0 1.000000 0 0 0 0 1.000000 0 0 0 1.000000 0"
        />
      </filter>
      <filter
        id="turn-sea-f"
        width="214.3%"
        height="226.3%"
        x="-57.1%"
        y="-63.2%"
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
          result="shadowMatrixOuter1"
          values="0 0 0 0 0 0 0 0 0 0.301474017 0 0 0 0 0.790524248 0 0 0 1 0"
        />
        <feMerge>
          <feMergeNode in="shadowMatrixOuter1" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <linearGradient id="turn-sea-c" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#79B3FF" />
        <stop offset="100%" stop-color="#005EDE" />
      </linearGradient>
      <path
        id="turn-sea-a"
        d="M0 0h22c11.046 0 20 8.954 20 20v22H20C8.954 42 0 33.046 0 22V0Z"
      />
    </defs>
    <g fill="none" fill-rule="evenodd">
      <g fill-rule="nonzero" transform="translate(1)">
        <use xlink:href="#turn-sea-a" fill="#000" filter="url(#turn-sea-b)" />
        <use xlink:href="#turn-sea-a" fill="url(#turn-sea-c)" />
        <use xlink:href="#turn-sea-a" fill="#000" filter="url(#turn-sea-d)" />
      </g>
      <g filter="url(#turn-sea-e)" transform="translate(1)">
        <g filter="url(#turn-sea-f)" transform="translate(11 11)">
          <path
            fill="#000"
            fill-rule="nonzero"
            d="M19.678 7.41c.46 0 .875-.282 1.052-.715.176-.432.078-.93-.247-1.262L15.272.132a.436.436 0 0 0-.625 0l-.985 1.002a.455.455 0 0 0 0 .635l3.268 3.325H.436A.44.44 0 0 0 0 5.538v1.428a.44.44 0 0 0 .436.444h19.242Zm.88 4.18H1.322c-.46 0-.875.282-1.051.715-.177.432-.08.93.246 1.262l5.212 5.301a.436.436 0 0 0 .624 0l.986-1.002a.455.455 0 0 0 0-.635L4.07 13.906h16.488a.445.445 0 0 0 .442-.45V12.04a.446.446 0 0 0-.442-.449Z"
          />
        </g>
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
  name: 'TurnSea',
  props: ['color'],
})
</script>

<template>
  <svg viewBox="0 0 34 34">
    <defs>
      <linearGradient x1="84.356%" x2="19.868%" y1="0%" y2="81.418%">
        <stop offset="0%" stop-color="#B6B0FD" />
        <stop offset="100%" stop-color="#969BFF" />
      </linearGradient>
      <filter
        id="b"
        width="135%"
        height="134.9%"
        x="-17.5%"
        y="-12.5%"
        filterUnits="objectBoundingBox"
      >
        <feOffset dy="1" in="SourceAlpha" result="shadowOffsetOuter1" />
        <feGaussianBlur
          in="shadowOffsetOuter1"
          result="shadowBlurOuter1"
          stdDeviation="1"
        />
        <feColorMatrix
          in="shadowBlurOuter1"
          values="0 0 0 0 0.33137415 0 0 0 0 0.339478954 0 0 0 0 0.671775928 0 0 0 1 0"
        />
      </filter>
      <path
        id="a"
        d="M24.5 7a2 2 0 0 1 2 2v11.67c1.556.606 2.5 1.402 2.5 2.273 0 1.53-2.906 2.825-6.924 3.271v.557a.2.2 0 0 1-.251.193l-.058-.026-1.746-1.155a.2.2 0 0 1-.047-.29l.047-.044 1.746-1.155a.2.2 0 0 1 .303.114l.007.053v.594c3.375-.4 5.77-1.383 5.77-2.112 0-.36-.584-.78-1.58-1.164a2.001 2.001 0 0 1-1.767 1.063H14.333a2 2 0 0 1-1.877-1.31c-1.432.44-2.302.972-2.302 1.411 0 .729 2.394 1.713 5.77 2.112v-.594a.2.2 0 0 1 .31-.167l1.745 1.155a.2.2 0 0 1 0 .334l-1.746 1.155a.2.2 0 0 1-.31-.167v-.557l-.304-.035C11.76 25.702 9 24.434 9 22.943c0-1.017 1.287-1.932 3.333-2.561V9a2 2 0 0 1 2-2H24.5Zm-8.231 2.263c-.87 0-1.575.676-1.575 1.509 0 .833.705 1.509 1.575 1.509.869 0 1.574-.676 1.574-1.51 0-.832-.705-1.508-1.574-1.508Z"
      />
    </defs>
    <g fill="none" fill-rule="nonzero">
      <path
        d="M0 0h30a4 4 0 0 1 4 4v30H24C10.745 34 0 23.255 0 10V0Z"
        :fill="color || 'currentColor'"
      />
      <g>
        <use xlink:href="#a" filter="url(#b)" :fill="color || 'currentColor'" />
        <use xlink:href="#a" :fill="color || 'currentColor'" />
      </g>
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'Turn',
  props: ['color'],
})
</script>

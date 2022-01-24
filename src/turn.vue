<template>
  <svg
    width="34"
    height="34"
    xmlns="http://www.w3.org/2000/svg"
    xmlns:xlink="http://www.w3.org/1999/xlink"
  >
    <defs>
      <linearGradient x1="84.356%" y1="0%" x2="19.868%" y2="81.418%" id="a">
        <stop stop-color="#B6B0FD" offset="0%" />
        <stop stop-color="#969BFF" offset="100%" />
      </linearGradient>
      <filter
        x="-17.5%"
        y="-12.5%"
        width="135%"
        height="134.9%"
        filterUnits="objectBoundingBox"
        id="b"
      >
        <feOffset dy="1" in="SourceAlpha" result="shadowOffsetOuter1" />
        <feGaussianBlur
          stdDeviation="1"
          in="shadowOffsetOuter1"
          result="shadowBlurOuter1"
        />
        <feColorMatrix
          values="0 0 0 0 0.33137415 0 0 0 0 0.339478954 0 0 0 0 0.671775928 0 0 0 1 0"
          in="shadowBlurOuter1"
        />
      </filter>
      <path
        d="M24.5 7a2 2 0 0 1 2 2v11.67c1.556.606 2.5 1.402 2.5 2.273 0 1.53-2.906 2.825-6.924 3.271v.557a.2.2 0 0 1-.251.193l-.058-.026-1.746-1.155a.2.2 0 0 1-.047-.29l.047-.044 1.746-1.155a.2.2 0 0 1 .303.114l.007.053v.594c3.375-.4 5.77-1.383 5.77-2.112 0-.36-.584-.78-1.58-1.164a2.001 2.001 0 0 1-1.767 1.063H14.333a2 2 0 0 1-1.877-1.31c-1.432.44-2.302.972-2.302 1.411 0 .729 2.394 1.713 5.77 2.112v-.594a.2.2 0 0 1 .31-.167l1.745 1.155a.2.2 0 0 1 0 .334l-1.746 1.155a.2.2 0 0 1-.31-.167v-.557l-.304-.035C11.76 25.702 9 24.434 9 22.943c0-1.017 1.287-1.932 3.333-2.561V9a2 2 0 0 1 2-2H24.5Zm-8.231 2.263c-.87 0-1.575.676-1.575 1.509 0 .833.705 1.509 1.575 1.509.869 0 1.574-.676 1.574-1.51 0-.832-.705-1.508-1.574-1.508Z"
        id="c"
      />
    </defs>
    <g fill-rule="nonzero" fill="none">
      <path
        d="M0 0h30a4 4 0 0 1 4 4v30H24C10.745 34 0 23.255 0 10V0Z"
        fill="url(#a)"
      />
      <g>
        <use fill="#000" filter="url(#b)" xlink:href="#c" />
        <use fill="#FFF" xlink:href="#c" />
      </g>
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'Turn',
})
</script>

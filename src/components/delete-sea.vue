<template>
  <svg viewBox="0 0 42 42">
    <defs>
      <linearGradient
        id="delete-sea-c"
        x1="6.045%"
        x2="94.371%"
        y1="-3.284%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#0662E0" />
        <stop offset="100%" stop-color="#0561E0" />
      </linearGradient>
      <linearGradient id="delete-sea-d" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#74AFFE" />
        <stop offset="100%" stop-color="#015FDE" />
      </linearGradient>
      <filter
        id="delete-sea-b"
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
      <circle id="delete-sea-a" cx="15" cy="15" r="15" />
    </defs>
    <g fill="none" fill-rule="evenodd">
      <g transform="translate(6 4)">
        <use
          xlink:href="#delete-sea-a"
          fill="#000"
          filter="url(#delete-sea-b)"
        />
        <use
          xlink:href="#delete-sea-a"
          fill="#C6DEFF"
          stroke="url(#delete-sea-c)"
          stroke-width="2"
        />
      </g>
      <path
        fill="url(#delete-sea-d)"
        fill-rule="nonzero"
        d="M13.148 2.268c.367 0 .67.06.908.18s.427.27.568.45c.14.18.238.376.293.586.055.21.083.405.083.585 0 .084-.003.15-.01.198-.005.048-.008.09-.008.126v.108h-1.21v9.452a1.736 1.736 0 0 1-.568 1.278 2.106 2.106 0 0 1-.67.405 2.497 2.497 0 0 1-.908.153H3.447c-.317 0-.617-.048-.898-.144a2.166 2.166 0 0 1-.724-.405 1.884 1.884 0 0 1-.477-.63 1.938 1.938 0 0 1-.174-.837V4.501H.037c-.013-.012-.019-.042-.019-.09A4.498 4.498 0 0 1 0 3.853a1.682 1.682 0 0 1 1.009-1.458c.232-.108.507-.163.825-.163h1.632V1.134c0-.312.11-.579.33-.8C4.016.11 4.285 0 4.603 0h5.74c.427 0 .724.111.889.333.165.222.247.49.247.801V2.25c.257.012.532.018.825.018h.844Zm-7.663 0H9.46V1.222H5.485v1.046Zm-1.45 11.397c.39 0 .586-.246.586-.738V4.573H3.484v8.354c0 .252.04.438.12.558.079.12.222.18.43.18Zm3.465-.018c.208 0 .348-.057.422-.171.073-.114.11-.297.11-.55V4.574H6.895v8.354c0 .48.202.72.605.72Zm3.447-.036c.22 0 .367-.057.44-.171.074-.114.11-.297.11-.55V4.574h-1.155v8.318c0 .48.202.72.605.72Z"
        transform="translate(13 11)"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'DeleteSea',
  props: ['color'],
})
</script>

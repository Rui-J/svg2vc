<template>
  <svg viewBox="0 0 40 44">
    <g fill="none" fill-rule="evenodd">
      <g opacity=".513">
        <path
          fill="url(#distribution-seniority-a)"
          d="M0 10.131 20.142 0 40 10.131 20.03 20z"
        />
        <path
          fill="url(#distribution-seniority-b)"
          d="m0 10 20 10.12V44L0 34.79z"
        />
        <path
          fill="url(#distribution-seniority-c)"
          d="m20 10 20 10.12V44l-20-9.21z"
          transform="matrix(-1 0 0 1 60 0)"
        />
      </g>
      <g
        fill="url(#distribution-seniority-d)"
        fill-rule="nonzero"
        transform="translate(9 11)"
      >
        <path
          d="M11 0C4.925 0 0 4.925 0 11c0 6.074 4.925 11 11 11s11-4.925 11-11S17.077 0 11 0Zm6.67 17.671A9.408 9.408 0 1 1 4.377 4.355 9.408 9.408 0 0 1 17.67 17.67Z"
        />
        <path
          d="M11 2.87A8.128 8.128 0 0 0 2.87 11 8.129 8.129 0 0 0 11 19.13 8.13 8.13 0 0 0 19.13 11 8.13 8.13 0 0 0 11 2.87Zm4.09 8.327h-4.861a.814.814 0 0 1-.813-.813V5.526a.813.813 0 1 1 1.626 0V9.57h4.048a.813.813 0 0 1 0 1.626Z"
        />
      </g>
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'DistributionSeniority',
  props: ['color'],
})
</script>

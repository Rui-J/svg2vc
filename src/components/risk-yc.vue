<template>
  <svg viewBox="0 0 32 32">
    <defs>
      <linearGradient id="risk-yc-a" x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#2BF0AE" />
        <stop offset="100%" stop-color="#57BEF1" />
      </linearGradient>
    </defs>
    <g fill="none" fill-rule="nonzero">
      <circle cx="16" cy="16" r="16" fill="url(#risk-yc-a)" />
      <path
        fill="#FFF"
        d="M24.986 16.194v1.856a.964.964 0 0 1-.016.17.807.807 0 0 1 .016.171v3.08a.857.857 0 0 1-1.712 0v-2.565H8.728v2.567a.857.857 0 0 1-1.712 0V10.862a.857.857 0 0 1 1.712 0v5.332h3.764v-2.567c0-.473.384-.856.856-.856H24.13c.472 0 .856.383.856.856v2.567Zm-14.29-.512a1.454 1.454 0 1 1 0-2.908 1.454 1.454 0 0 1 0 2.908Z"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'RiskYc',
  props: ['color'],
})
</script>

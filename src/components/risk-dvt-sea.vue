<template>
  <svg viewBox="0 0 35 35">
    <g fill="none" fill-rule="evenodd" transform="translate(4 4)">
      <rect
        width="31"
        height="31"
        x="-2"
        y="-2"
        fill="#AB8CEC"
        stroke="#AB8CEC"
        stroke-opacity=".2"
        stroke-width="4"
        rx="8"
      />
      <path
        fill="#FFF"
        d="M20.682 7.318a4.5 4.5 0 0 1 0 6.364l-7 7a4.5 4.5 0 0 1-6.364-6.364l7-7a4.5 4.5 0 0 1 6.364 0Zm-9.247 5.36-.135.126-2.545 2.546a2.7 2.7 0 0 0 3.683 3.945l.135-.127 2.545-2.545a2.7 2.7 0 0 0-3.683-3.945Zm4.14-4.465a1.234 1.234 0 0 0-1.743.07 1.128 1.128 0 0 0 .325 1.775c.657.327 1.302.797 1.937 1.41.667.644 1.16 1.34 1.483 2.089a1.077 1.077 0 0 0 1.722.365.98.98 0 0 0-.174-1.567 6.035 6.035 0 0 1-1.134-.887c-.723-.698-1.45-1.686-2.183-2.962a1.233 1.233 0 0 0-.233-.293Z"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'RiskDvtSea',
  props: ['color'],
})
</script>

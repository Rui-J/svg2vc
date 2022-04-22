<template>
  <svg viewBox="0 0 35 35">
    <g fill="none" fill-rule="evenodd">
      <rect
        width="31"
        height="31"
        x="-2"
        y="-2"
        fill="#00C7E9"
        stroke="#00C7E9"
        stroke-opacity=".2"
        stroke-width="4"
        rx="8"
        transform="translate(4 4)"
      />
      <g fill="#FFF" fill-rule="nonzero">
        <path
          d="M15.368 20H12.07a.71.71 0 0 1 .016.38 1.895 1.895 0 0 0-.032 1.01c.162.574 2.258.237 2.258.237.855-.303.259 3.373.259 3.373H16v-4.334a.657.657 0 0 0-.632-.666Z"
        />
        <path
          d="M22.734 12.45c-1.288-3.724-5.227-3.445-5.227-3.445-4.74.141-4.946 4.325-4.946 4.325-.487.745-.07.957-.07.957.175.387-1.288 2.375-1.288 2.375-.698.71.626.816.626.816.594.107.14.852.14.852a.523.523 0 0 0-.07.168h3.94c1.05 0 1.902.867 1.902 1.935V25h3.462c.068-.495-.732-3.439-.732-3.439-.453-2.057 1.367-4.077 1.367-4.077 1.902-2.868.896-5.035.896-5.035Z"
        />
      </g>
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'RiskAspirationSea',
  props: ['color'],
})
</script>

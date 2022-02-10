<template>
  <svg viewBox="0 0 32 32">
    <g fill="none" fill-rule="nonzero">
      <circle cx="16" cy="16" r="16" :fill="color || 'currentColor'" />
      <path
        d="M24.986 16.194v1.856a.964.964 0 0 1-.016.17.807.807 0 0 1 .016.171v3.08a.857.857 0 0 1-1.712 0v-2.565H8.728v2.567a.857.857 0 0 1-1.712 0V10.862a.857.857 0 0 1 1.712 0v5.332h3.764v-2.567c0-.473.384-.856.856-.856H24.13c.472 0 .856.383.856.856v2.567Zm-14.29-.512a1.454 1.454 0 1 1 0-2.908 1.454 1.454 0 0 1 0 2.908Z"
        fill="#ffffff"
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

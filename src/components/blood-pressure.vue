<template>
  <svg viewBox="0 0 14 20">
    <g fill="none" fill-rule="evenodd">
      <path
        d="M6 0a3 3 0 0 1 3 3v8H3V3a3 3 0 0 1 3-3Z"
        :fill="color || 'currentColor'"
      />
      <path
        d="M6 8a6 6 0 1 1 0 12A6 6 0 0 1 6 8Zm0 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"
        :fill="color || 'currentColor'"
      />
      <circle cx="6" cy="14" r="2" :fill="color || 'currentColor'" />
      <path
        stroke-linecap="round"
        d="M10 1.5h3M10 3.5h3M10 5.5h3"
        :stroke="color || 'currentColor'"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'BloodPressure',
  props: ['color'],
})
</script>

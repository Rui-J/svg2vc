<template>
  <svg viewBox="0 0 40 40">
    <g fill="none" fill-rule="evenodd">
      <circle cx="20" cy="20" r="20" :fill="color || 'currentColor'" />
      <path
        stroke-linecap="round"
        stroke-width="4"
        d="m11.335 21.006 18.807-.141"
        stroke="#fff"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'RemoveFilled',
  props: ['color'],
})
</script>

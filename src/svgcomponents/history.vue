<template>
  <svg viewBox="0 0 32 32">
    <g fill="none" fill-rule="evenodd">
      <circle
        cx="16"
        cy="16"
        r="16"
        fill-rule="nonzero"
        :fill="color || 'currentColor'"
      />
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2"
        d="M15.5 8.652v8.768l5 5.232"
        :stroke="color || 'currentColor'"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'History',
  props: ['color'],
})
</script>

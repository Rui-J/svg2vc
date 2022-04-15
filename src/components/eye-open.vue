<template>
  <svg viewBox="0 0 24 17">
    <g fill="none" fill-rule="evenodd">
      <path
        stroke-width="2"
        d="M12 1C7.23 1 1 5.83 1 8.18c0 2.35 6.23 7.18 11 7.18s11-4.83 11-7.18C23 5.83 16.77 1 12 1Z"
        :stroke="color || 'currentColor'"
      />
      <path
        d="M11.977 4.36a3.773 3.773 0 1 0 0 7.546 3.773 3.773 0 1 0 0-7.547Z"
        :fill="color || 'currentColor'"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'EyeOpen',
  props: ['color'],
})
</script>

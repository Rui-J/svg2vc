<template>
  <svg viewBox="0 0 38 38">
    <path
      fill-rule="evenodd"
      d="M19.83 22.942c-.84 1-2.202 1-3.04 0l-4.34-5.174c-.839-1-.41-1.812.984-1.812h9.75c1.383 0 1.823.812.984 1.812l-4.339 5.174Z"
      :fill="color || 'currentColor'"
    />
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'ArrowDown',
  props: ['color'],
})
</script>

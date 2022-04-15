<template>
  <svg viewBox="0 0 38 38">
    <path
      fill-rule="evenodd"
      d="M17.786 16.707c.84-1.001 2.201-1 3.04 0l4.339 5.173c.84 1 .41 1.812-.983 1.812H14.43c-1.383 0-1.822-.812-.984-1.812l4.34-5.173Z"
      :fill="color || 'currentColor'"
    />
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'ArrowUp',
  props: ['color'],
})
</script>

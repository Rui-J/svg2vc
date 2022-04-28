<template>
  <svg viewBox="0 0 40 40">
    <path
      fill-rule="evenodd"
      d="M19.12 2.667 29.933 15.24c1.32 1.357 1.353 3.594.076 4.996-1.278 1.401-3.383 1.437-4.702.08l-2.282-2.878v16.459c0 1.807-1.626 3.288-3.693 3.425l-.313.01c-2.213 0-4.007-1.538-4.007-3.435l-.001-16.465-2.394 2.926c-1.256 1.27-3.203 1.293-4.482.1l-.219-.222c-1.266-1.413-1.215-3.65.115-4.995L19.12 2.667Z"
      :fill="color || 'currentColor'"
    />
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'Top',
  props: ['color'],
})
</script>

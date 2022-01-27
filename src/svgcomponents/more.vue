<template>
  <svg viewBox="0 0 32 32">
    <path
      :fill="color || 'currentColor'"
      fill="none"
      fill-rule="evenodd"
      d="M16 0c8.837 0 16 7.163 16 16s-7.163 16-16 16S0 24.837 0 16 7.163 0 16 0ZM7.658 13.323a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm8.722-.034a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm8.628-.036a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"
    />
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'More',
  props: ['color'],
})
</script>

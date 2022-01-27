<template>
  <svg viewBox="0 0 17 17">
    <path
      :fill="color || 'currentColor'"
      fill="none"
      fill-rule="nonzero"
      d="M2 4.928a8 8 0 1 1 13.856 8A8 8 0 0 1 2 4.928Zm1.732 1a6 6 0 1 0 10.392 6 6 6 0 0 0-10.392-6Zm4.61-.982a1 1 0 0 1 1.008.992l.024 2.935 2.305.006a1 1 0 1 1-.005 2L8.38 10.87a1 1 0 0 1-.997-.992L7.35 5.955a1 1 0 0 1 .991-1.009Z"
    />
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'Clock',
  props: ['color'],
})
</script>

<template>
  <svg viewBox="0 0 40 40">
    <path
      fill-rule="evenodd"
      d="M20.12 37.334 30.934 24.76c1.32-1.36 1.354-3.596.076-4.996a3.188 3.188 0 0 0-4.702-.08l-2.282 2.878V6.102c0-1.806-1.626-3.288-3.692-3.424l-.314-.012c-2.212 0-4.006 1.54-4.006 3.436l-.002 16.466-2.394-2.926a3.182 3.182 0 0 0-4.482-.1l-.22.22a3.69 3.69 0 0 0 .116 4.996L20.12 37.334Z"
      :fill="color || 'currentColor'"
    />
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'Bottom',
  props: ['color'],
})
</script>

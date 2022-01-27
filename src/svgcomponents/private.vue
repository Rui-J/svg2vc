<template>
  <svg viewBox="0 0 12 16">
    <path
      :fill="color || 'currentColor'"
      fill="none"
      fill-rule="evenodd"
      d="M11.533 1.809c-.131.004-.26.006-.388.006-3.332 0-4.8-1.455-4.812-1.468L6 0l-.333.347c-.014.016-1.563 1.58-5.2 1.462L0 1.794V8.39c0 1.727.605 4.246 5.837 6.174l.163.06.163-.06C11.395 12.637 12 10.118 12 8.39V1.794l-.467.015Zm-6.13 8.538-3.492-2.95.928-.717 1.857 1.306s2.564-2.528 5.04-3.708l.353.38s-3.094 2.444-4.686 5.689Z"
    />
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'Private',
  props: ['color'],
})
</script>

<template>
  <svg viewBox="0 0 16 16">
    <defs>
      <linearGradient x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#5286F7" />
        <stop offset="100%" stop-color="#5150E0" />
      </linearGradient>
    </defs>
    <path
      fill-rule="evenodd"
      d="M16 5.867c0 1.066-.851 1.6-1.6 1.6h-4.267c-.979 0-1.6-.742-1.6-1.73V1.6c0-.986.621-1.6 1.6-1.6H14.4c.98.001 1.6.614 1.6 1.6v4.267ZM4.8 8.533H1.6c-.98 0-1.6.742-1.6 1.728V14.4c0 .986.62 1.6 1.6 1.6h4.267c.75 0 1.6-.615 1.6-1.6v-4.267c0-.987-.621-1.6-1.6-1.6H4.8Zm5.462 0c-.986 0-1.729.62-1.729 1.6V14.4c0 1.11.66 1.6 1.727 1.6h4.14c.986 0 1.6-.62 1.6-1.6v-4.267c.001-.98-.614-1.6-1.6-1.6h-4.138ZM1.6 0C.614 0 0 .62 0 1.6v4.267c0 .984.615 1.6 1.6 1.6h4.267c.986 0 1.6-.62 1.6-1.6V1.6c0-.978-.614-1.6-1.6-1.6H1.6Z"
      :fill="color || 'currentColor'"
    />
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'TableType',
  props: ['color'],
})
</script>

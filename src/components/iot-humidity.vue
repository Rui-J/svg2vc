<template>
  <svg viewBox="0 0 18 18">
    <g fill-rule="evenodd" :fill="color || 'currentColor'">
      <path
        d="M6.77 11.299c0-3.76 2.707-6.62 4.23-8.01C9.392 1.41 7.785.266 7.7.184c-.338-.245-.677-.245-1.015 0C6.43.347 0 5.006 0 11.054 0 14.893 3.215 18 7.192 18c1.27 0 2.37-.327 3.385-.817-2.2-1.063-3.808-3.351-3.808-5.884Z"
      />
      <path
        d="M13.5 3.19c-.333-.254-.667-.254-1 0-.167.17-4.5 3.394-4.5 7.72 0 2.8 2.25 5.09 5 5.09s5-2.29 5-5.09c0-4.241-4.333-7.55-4.5-7.72Z"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'IotHumidity',
  props: ['color'],
})
</script>

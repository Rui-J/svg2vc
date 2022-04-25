<template>
  <svg viewBox="0 0 20 16">
    <path
      fill-rule="evenodd"
      d="M13.12 0c.413.945.97 2.69.207 4H15a3 3 0 0 1 2.175 5.066A3.498 3.498 0 0 1 16.5 16h-13a3.5 3.5 0 0 1 0-7h.265A3 3 0 0 1 6 4l1.03.001c.13-1.035.742-2.563 2.783-2.682C12.18 1.181 12.862.485 13.119 0Z"
      :fill="color || 'currentColor'"
    />
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'StoolFrequency',
  props: ['color'],
})
</script>

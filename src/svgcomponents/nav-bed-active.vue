<template>
  <svg viewBox="0 0 26 28">
    <path
      :fill="color || 'currentColor'"
      fill="none"
      fill-rule="nonzero"
      d="M1.661.444c.918 0 1.662.744 1.662 1.662l-.001 14.338h18.826V8.106a1.661 1.661 0 0 1 3.323 0v19.338h-3.323v-4H3.322v4H0V2.106C0 1.188.744.444 1.661.444Zm18.392 6a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H5.335a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h14.718Z"
    />
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'NavBedActive',
  props: ['color'],
})
</script>

<template>
  <svg viewBox="0 0 19 13">
    <path
      :fill="color || 'currentColor'"
      fill="none"
      fill-rule="nonzero"
      d="M6.499.293a1 1 0 0 1 1.414 1.414l-3.5 3.498H17.59a1 1 0 0 1 .994.884l.006.117a1 1 0 0 1-1 1L4.414 7.205l3.499 3.5a1 1 0 0 1 .083 1.32l-.083.094a1 1 0 0 1-1.414 0L.586 6.206Z"
    />
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'Back',
  props: ['color'],
})
</script>

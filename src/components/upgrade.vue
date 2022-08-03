<template>
  <svg viewBox="0 0 44 29">
    <path
      fill-rule="evenodd"
      d="M70 81.17c12.672 6.033 22.689 7.709 30.052 5.03.103-1.76.11-3.493.021-5.2l14.426 8.296-13.574 10.279-.054-5.318c-12.345 2.336-22.197 3.504-29.557 3.504-.025-1.69-.463-7.22-1.314-16.59Z"
      transform="scale(1 -1) rotate(20 348.115 -159.495)"
      :fill="color || 'currentColor'"
    />
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'Upgrade',
  props: ['color'],
})
</script>

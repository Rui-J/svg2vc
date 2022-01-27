<template>
  <svg viewBox="0 0 14 14">
    <g fill="none" fill-rule="evenodd">
      <circle cx="7" cy="7" r="7" :fill="color || 'currentColor'" />
      <path
        fill-rule="nonzero"
        d="m5.02 3.718 2.093 2.091 2.092-2.091a.75.75 0 0 1 .976-.073l.084.073a.75.75 0 0 1 0 1.06L8.173 6.87l2.092 2.092a.75.75 0 1 1-1.06 1.061L7.113 7.93 5.02 10.023a.75.75 0 0 1-.977.073l-.084-.073a.75.75 0 0 1 0-1.06L6.052 6.87 3.96 4.778a.75.75 0 0 1 1.06-1.06Z"
        :fill="color || 'currentColor'"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'Close',
  props: ['color'],
})
</script>

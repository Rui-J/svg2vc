<template>
  <svg viewBox="0 0 13 13">
    <g fill="none" fill-rule="evenodd" :stroke="color || 'currentColor'">
      <path
        fill-rule="nonzero"
        stroke-width=".2"
        d="M6.776.3c-3.312 0-6 2.688-6 6s2.688 6 6 6 6-2.688 6-6-2.688-6-6-6Zm0 11.04a5.04 5.04 0 1 1 0-10.08 5.04 5.04 0 1 1 0 10.08Z"
        :fill="color || 'currentColor'"
      />
      <path d="m8.325 6.195-2.368 1.4-.175-2.476 2.543 1.076Z" />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'StateExecuting',
  props: ['color'],
})
</script>

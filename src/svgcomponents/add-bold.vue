<template>
  <svg viewBox="0 0 32 32">
    <g
      fill="none"
      fill-rule="evenodd"
      stroke="#2E29EC"
      stroke-linecap="round"
      stroke-width="8"
    >
      <path d="M4 16h24M16 4v24" />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'AddBold',
  props: ['color'],
})
</script>

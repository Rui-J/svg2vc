<template>
  <svg viewBox="0 0 32 32">
    <g fill="none" fill-rule="evenodd">
      <circle
        cx="16"
        cy="16"
        r="16"
        fill-rule="nonzero"
        :fill="color || 'currentColor'"
      />
      <path
        d="M16 8a8 8 0 1 1 0 16 8 8 0 0 1 0-16Zm-3 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm6 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"
        :fill="color || 'currentColor'"
      />
      <path
        stroke-linecap="round"
        d="M16 18.038c2.343-.086 3.564 1.22 4.152 2.493"
        :stroke="color || 'currentColor'"
      />
      <path
        stroke-linecap="round"
        d="M16.36 18.038c-2.342-.086-3.563 1.22-4.151 2.493"
        :stroke="color || 'currentColor'"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'RiskPain',
  props: ['color'],
})
</script>

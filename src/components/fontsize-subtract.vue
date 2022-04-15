<template>
  <svg viewBox="0 0 38 38">
    <g fill-rule="evenodd" :fill="color || 'currentColor'">
      <text font-size="28" transform="translate(0 -1)">
        <tspan x="8" y="32">A</tspan>
      </text>
      <path
        d="m23.22 11.77 6.667-.048a.638.638 0 0 0 .643-.634.639.639 0 0 0-.653-.624l-6.666.049a.638.638 0 0 0-.644.633.639.639 0 0 0 .653.624Z"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'FontsizeSubtract',
  props: ['color'],
})
</script>

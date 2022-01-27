<template>
  <svg viewBox="0 0 38 38">
    <g fill="none" fill-rule="evenodd" transform="translate(0 -1)">
      <rect
        width="36.714"
        height="36.714"
        x=".5"
        y="1.5"
        fill="#FFF"
        stroke="#C9C9C9"
        rx="4"
      />
      <text
        fill="#2E29EC"
        font-family="SourceHanSansCN-Medium, Source Han Sans CN"
        font-size="28"
        font-weight="400"
      >
        <tspan x="8" y="32">A</tspan>
      </text>
      <path
        fill="#2E29EC"
        fill-rule="nonzero"
        d="m23.22 12.77 6.667-.048a.638.638 0 0 0 .643-.634.639.639 0 0 0-.653-.624l-6.666.049a.638.638 0 0 0-.644.633.639.639 0 0 0 .653.624Z"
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

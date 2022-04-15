<template>
  <svg viewBox="0 0 38 38">
    <g fill-rule="evenodd" :fill="color || 'currentColor'">
      <text font-size="28" transform="translate(0 -1)">
        <tspan x="8" y="32">A</tspan>
      </text>
      <path
        d="M26.601 7.084c.347 0 .629.29.629.648l-.002 2.75 2.65-.018a.643.643 0 0 1 .643.522l.01.102a.638.638 0 0 1-.644.634l-2.66.018.001 2.659c0 .322-.228.59-.527.64l-.102.008a.638.638 0 0 1-.628-.648v-2.65l-2.75.02a.643.643 0 0 1-.644-.521l-.01-.102a.638.638 0 0 1 .644-.633l2.76-.021.001-2.76c0-.322.228-.59.527-.64Z"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'FontsizeAdd',
  props: ['color'],
})
</script>

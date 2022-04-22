<template>
  <svg viewBox="0 0 35 35">
    <g fill="none" fill-rule="evenodd" transform="translate(4 4)">
      <rect
        width="31"
        height="31"
        x="-2"
        y="-2"
        fill="#00BAE9"
        stroke="#00BAE9"
        stroke-opacity=".2"
        stroke-width="4"
        rx="8"
      />
      <path
        fill="#FFF"
        fill-rule="nonzero"
        d="M14 5a8 8 0 1 1 0 16 8 8 0 0 1 0-16Zm-3 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm6 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"
      />
      <path
        stroke="#00BAE9"
        stroke-linecap="round"
        d="M14 15.038c2.343-.086 3.564 1.22 4.152 2.493"
      />
      <path
        stroke="#00BAE9"
        stroke-linecap="round"
        d="M14.36 15.038c-2.342-.086-3.563 1.22-4.151 2.493"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'RiskPainSea',
  props: ['color'],
})
</script>

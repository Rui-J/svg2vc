<template>
  <svg viewBox="0 0 42 42">
    <g fill="none" fill-rule="evenodd">
      <g transform="translate(6 4)">
        <use xlink:href="#add-sea-a" fill="#000" filter="url(#add-sea-b)" />
        <use
          xlink:href="#add-sea-a"
          fill="#C6DEFF"
          stroke="url(#add-sea-c)"
          stroke-width="2"
        />
      </g>
      <path
        stroke="url(#add-sea-d)"
        stroke-linecap="round"
        stroke-width="4"
        d="M.324 9.271 9.022.442M.324.26l8.698 8.828"
        transform="rotate(45 -4.514 32.041)"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'AddSea',
  props: ['color'],
})
</script>

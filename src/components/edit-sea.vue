<template>
  <svg viewBox="0 0 42 42">
    <g fill="none" fill-rule="evenodd">
      <g transform="translate(6 4)">
        <use xlink:href="#edit-sea-a" fill="#000" filter="url(#edit-sea-b)" />
        <use
          xlink:href="#edit-sea-a"
          fill="#C6DEFF"
          stroke="url(#edit-sea-c)"
          stroke-width="2"
        />
      </g>
      <g fill-rule="nonzero">
        <path
          fill="url(#edit-sea-d)"
          d="M15.373 3.924a1 1 0 0 1 .116 1.993l-.116.007H5.446a1 1 0 0 1-.117-1.994l.117-.006h9.927Z"
          transform="rotate(-45 30.084 -5.312)"
        />
        <path
          fill="url(#edit-sea-e)"
          d="M8.945.086a1 1 0 0 1 .116 1.993l-.116.007H2v11h11v-5.5a1 1 0 0 1 1.993-.117l.007.117v5.5a2 2 0 0 1-1.85 1.994l-.15.006H2a2 2 0 0 1-1.995-1.85L0 13.085v-11A2 2 0 0 1 1.85.09L2 .086h6.945Z"
          transform="translate(13 10.914)"
        />
      </g>
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'EditSea',
  props: ['color'],
})
</script>

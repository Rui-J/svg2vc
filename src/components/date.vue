<template>
  <svg viewBox="0 0 16 15">
    <g fill="none" fill-rule="evenodd">
      <path
        d="M15 1.5h-1.984a1.5 1.5 0 0 0-1.5-1.5h-.25a1.5 1.5 0 0 0-1.5 1.5H6.25A1.495 1.495 0 0 0 4.75 0H4.5A1.5 1.5 0 0 0 3 1.5H1a1 1 0 0 0-1 1V14a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V2.5a1 1 0 0 0-1-1Zm-4.234.125a.625.625 0 1 1 1.25 0v1.25a.625.625 0 1 1-1.25 0v-1.25ZM4 1.625a.625.625 0 1 1 1.25 0v1.25a.625.625 0 1 1-1.25 0v-1.25ZM15 13.5a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5v-7h14v7Z"
        :fill="color || 'currentColor'"
      />
      <path
        d="M1.5 7.5h4v2.727h-4V7.5Zm0 3.273h4V13.5h-4v-2.727ZM6 7.5h4v2.727H6V7.5Zm0 3.273h4V13.5H6v-2.727ZM10.5 7.5h4v2.727h-4V7.5Zm0 3.273h4V13.5h-4v-2.727Z"
        :fill="color || 'currentColor'"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'Date',
  props: ['color'],
})
</script>

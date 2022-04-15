<template>
  <svg viewBox="0 0 16 20">
    <g fill="none" fill-rule="evenodd">
      <path
        d="M14.997 2c.596.047 1.041.549 1 1.125v15.75c.041.576-.404 1.078-1 1.125H1.003c-.595-.048-1.04-.549-1-1.125V3.125c-.04-.576.405-1.077 1-1.125H3v1.5a1.5 1.5 0 0 0 1.356 1.493L4.5 5A1.5 1.5 0 0 0 6 3.5V2h4v1.5a1.5 1.5 0 0 0 1.356 1.493L11.5 5A1.5 1.5 0 0 0 13 3.5V2h1.997ZM3 15.25l-.102.007A.75.75 0 0 0 3 16.75h6l.102-.007A.75.75 0 0 0 9 15.25Zm0-4-.102.007A.75.75 0 0 0 3 12.75h8l.102-.007A.75.75 0 0 0 11 11.25Zm0-4-.102.007A.75.75 0 0 0 3 8.75h10.5l.102-.007A.75.75 0 0 0 13.5 7.25Z"
        :fill="color || 'currentColor'"
      />
      <path
        fill-rule="nonzero"
        d="M3.5 1.5v2a1 1 0 1 0 2 0v-2a1 1 0 1 0-2 0ZM10.5 1.5v2a1 1 0 0 0 2 0v-2a1 1 0 0 0-2 0Z"
        :fill="color || 'currentColor'"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'TablePlan',
  props: ['color'],
})
</script>

<template>
  <svg viewBox="0 0 24 18">
    <defs>
      <linearGradient x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#5286F7" />
        <stop offset="100%" stop-color="#5150E0" />
      </linearGradient>
    </defs>
    <path
      fill-rule="evenodd"
      d="M21 0v2.963h3v12.593c0 1.227-1.007 2.222-2.25 2.222H1.5A1.49 1.49 0 0 1 0 16.296V0h21Zm-4.5 13.333H12v1.482h4.5v-1.482Zm-6-5.926H3v7.408h7.5V7.407ZM18 10.37h-6v1.482h6V10.37Zm0-2.963h-6V8.89h6V7.407Zm0-2.963H3v1.482h15V4.444Z"
      :fill="color || 'currentColor'"
    />
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'MemoNews',
  props: ['color'],
})
</script>

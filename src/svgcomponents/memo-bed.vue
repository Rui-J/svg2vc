<template>
  <svg viewBox="0 0 23 19">
    <path
      :fill="color || 'currentColor'"
      fill="none"
      fill-rule="evenodd"
      d="M21.323 4.544V7.45H7.389a3.347 3.347 0 0 0-1.077-2.274C5.017 4.006 2.92 3.952 1.677 4.043V.7C1.601.233 1.333 0 .874 0 .416 0 .124.233 0 .7v17.187c.167.391.458.587.874.587s.684-.196.803-.587v-2.544h19.646v2.544c.139.391.424.587.855.587s.705-.196.822-.587V4.544c-.151-.334-.425-.501-.822-.501-.397 0-.682.167-.855.5Z"
    />
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'MemoBed',
  props: ['color'],
})
</script>

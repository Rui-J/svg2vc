<template>
  <svg viewBox="0 0 23 19">
    <defs>
      <linearGradient x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#5286F7" />
        <stop offset="100%" stop-color="#5150E0" />
      </linearGradient>
    </defs>
    <path
      fill-rule="evenodd"
      d="M1232.323 95.544v2.906h-13.934a3.347 3.347 0 0 0-1.077-2.274c-1.295-1.17-3.393-1.224-4.635-1.133V91.7c-.076-.467-.344-.7-.803-.7-.458 0-.75.233-.874.7v17.187c.167.391.458.587.874.587s.684-.196.803-.587v-2.544h19.646v2.544c.139.391.424.587.855.587s.705-.196.822-.587V95.544c-.151-.334-.425-.501-.822-.501-.397 0-.682.167-.855.5Z"
      transform="translate(-1211 -91)"
      :fill="color || 'currentColor'"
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

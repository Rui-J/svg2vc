<template>
  <svg viewBox="0 0 32 32">
    <defs>
      <linearGradient x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#F02B8F" />
        <stop offset="100%" stop-color="#F1AB57" />
      </linearGradient>
    </defs>
    <g fill="none" fill-rule="nonzero">
      <circle cx="16" cy="16" r="16" :fill="color || 'currentColor'" />
      <path
        d="m14.744 12.502 1.233-.328c-.002.046-.008.092-.008.14 0 1.41 1.158 2.555 2.586 2.555 1.427 0 2.586-1.144 2.586-2.554 0-.517-.157-.996-.423-1.398l.984-.262a.677.677 0 0 0 .484-.83.688.688 0 0 0-.84-.481l-.766.203L19.09 8l-3.315.879-.675 2.12-.716.19a.677.677 0 0 0-.485.83.69.69 0 0 0 .845.483Zm7.638 6.525c-.262-.875-.835-1.486-1.507-1.486-.454 0-.86.283-1.16.732a.922.922 0 0 0-.153-.213l-3.235-3.237v-.263c-.143 0-.284.01-.425.026a.906.906 0 0 0-.78.16C12.204 15.649 10 19.758 10 24.695h7.151V18.24l1.116 1.116a.916.916 0 0 0 .985.203c-.004.024-.01.045-.012.069h.624c.203-.533.577-.893 1.011-.893.288 0 .547.16.75.424v5.542h.901v-5.675h-.144Z"
        :fill="color || 'currentColor'"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'RiskAdl',
  props: ['color'],
})
</script>

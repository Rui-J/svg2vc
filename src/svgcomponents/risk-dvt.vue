<template>
  <svg viewBox="0 0 32 32">
    <defs>
      <linearGradient x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#2B47F0" />
        <stop offset="100%" stop-color="#57BEF1" />
      </linearGradient>
    </defs>
    <g fill="none" fill-rule="evenodd">
      <circle
        cx="16"
        cy="16"
        r="16"
        fill-rule="nonzero"
        :fill="color || 'currentColor'"
      />
      <path
        d="M23.425 9.075a5 5 0 0 1 0 7.071l-7.779 7.779a5 5 0 1 1-7.07-7.071l7.778-7.779a5 5 0 0 1 7.07 0Zm-10.281 5.962-.144.135L10.172 18a3 3 0 0 0 4.098 4.378l.144-.135 2.829-2.829a3 3 0 0 0-4.099-4.377Zm4.483-4.535a1.37 1.37 0 0 0-1.937.078 1.254 1.254 0 0 0 .362 1.972c.729.364 1.446.886 2.151 1.567.741.715 1.29 1.489 1.648 2.32a1.197 1.197 0 0 0 1.914.407 1.09 1.09 0 0 0-.194-1.741c-.4-.232-.82-.561-1.26-.986-.803-.776-1.611-1.873-2.425-3.291a1.37 1.37 0 0 0-.26-.326Z"
        :fill="color || 'currentColor'"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'RiskDvt',
  props: ['color'],
})
</script>

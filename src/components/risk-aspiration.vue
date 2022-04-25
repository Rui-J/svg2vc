<template>
  <svg viewBox="0 0 32 32">
    <defs>
      <linearGradient
        id="risk-aspiration-a"
        x1="50%"
        x2="50%"
        y1="0%"
        y2="100%"
      >
        <stop offset="0%" stop-color="#2BF0AE" />
        <stop offset="100%" stop-color="#57BEF1" />
      </linearGradient>
    </defs>
    <g fill="none" fill-rule="nonzero">
      <circle cx="16" cy="16" r="16" fill="url(#risk-aspiration-a)" />
      <g fill="#FFF">
        <path
          d="M13.21 19H9.086a.82.82 0 0 1 .02.455 2.186 2.186 0 0 0-.04 1.213c.203.69 2.823.285 2.823.285 1.07-.365.323 4.047.323 4.047H14v-5.2a.804.804 0 0 0-.79-.8Z"
        />
        <path
          d="M21.69 10.88c-1.503-4.188-6.099-3.875-6.099-3.875-5.53.16-5.77 4.866-5.77 4.866-.567.838-.081 1.077-.081 1.077.204.436-1.503 2.672-1.503 2.672-.814.798.73.918.73.918.693.12.164.958.164.958a.578.578 0 0 0-.082.19h4.596c1.226 0 2.22.974 2.22 2.176V25h4.038c.08-.557-.854-3.868-.854-3.868-.528-2.315 1.596-4.587 1.596-4.587 2.219-3.227 1.045-5.665 1.045-5.665Z"
        />
      </g>
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'RiskAspiration',
  props: ['color'],
})
</script>

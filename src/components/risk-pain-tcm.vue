<template>
  <svg viewBox="0 0 35 34">
    <g fill="none" fill-rule="evenodd">
      <path
        fill="url(#risk-pain-tcm-a)"
        stroke="#473024"
        stroke-width=".5"
        d="M19.277.861c-.371.247-1.092.726-2.426 1.447A180.134 180.134 0 0 1 14.447.905 15.341 15.341 0 0 0 5.3 6.09a15.225 15.225 0 0 0-3.651 9.912c0 3.824 1.405 7.32 3.729 10.003a15.338 15.338 0 0 0 9.302 5.133 22.22 22.22 0 0 1 2.44-1.297c1.053.582 1.859 1.003 2.416 1.263a15.34 15.34 0 0 0 9.161-5.189 15.225 15.225 0 0 0 3.652-9.913c0-3.832-1.412-7.335-3.744-10.02a15.337 15.337 0 0 0-9.33-5.122Z"
        transform="translate(.5 1)"
      />
      <path
        stroke="url(#risk-pain-tcm-b)"
        stroke-width=".5"
        d="M22.8 32C29.33 29.637 34 23.348 34 15.96A17.042 17.042 0 0 0 23.013 0"
        transform="translate(.5 1)"
      />
      <path
        stroke="url(#risk-pain-tcm-b)"
        stroke-width=".5"
        d="M0 32c6.53-2.363 11.2-8.652 11.2-16.04A17.042 17.042 0 0 0 .213 0"
        transform="matrix(-1 0 0 1 11.7 1)"
      />
      <path fill="#F6D093" d="m15.5 32.743 2.04-1.143 1.76 1.143-1.76.857z" />
      <path
        fill="url(#risk-pain-tcm-c)"
        fill-rule="nonzero"
        d="M17 8.5a8 8 0 1 1 0 16 8 8 0 0 1 0-16Zm.237 9.538-.053.001h-.06c-2.036.006-3.46.996-4.27 2.585l-.097.202a.5.5 0 0 0 .907.42c.62-1.34 1.703-2.163 3.352-2.204l.164-.003.174.001c1.64.043 2.723.866 3.342 2.206a.5.5 0 1 0 .908-.42c-.79-1.706-2.246-2.781-4.367-2.788ZM14 12.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm6 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"
        transform="translate(.5 1)"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'RiskPainTcm',
  props: ['color'],
})
</script>

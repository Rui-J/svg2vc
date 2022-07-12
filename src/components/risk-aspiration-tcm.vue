<template>
  <svg viewBox="0 0 35 34">
    <g fill="none" fill-rule="evenodd">
      <path
        fill="url(#risk-aspiration-tcm-a)"
        stroke="#473024"
        stroke-width=".5"
        d="M19.277.861c-.371.247-1.092.726-2.426 1.447A180.134 180.134 0 0 1 14.447.905 15.341 15.341 0 0 0 5.3 6.09a15.225 15.225 0 0 0-3.651 9.912c0 3.824 1.405 7.32 3.729 10.003a15.338 15.338 0 0 0 9.302 5.133 22.22 22.22 0 0 1 2.44-1.297c1.053.582 1.859 1.003 2.416 1.263a15.34 15.34 0 0 0 9.161-5.189 15.225 15.225 0 0 0 3.652-9.913c0-3.832-1.412-7.335-3.744-10.02a15.337 15.337 0 0 0-9.33-5.122Z"
        transform="translate(.5 1)"
      />
      <path
        stroke="url(#risk-aspiration-tcm-b)"
        stroke-width=".5"
        d="M22.8 32C29.33 29.637 34 23.348 34 15.96A17.042 17.042 0 0 0 23.013 0"
        transform="translate(.5 1)"
      />
      <path
        stroke="url(#risk-aspiration-tcm-b)"
        stroke-width=".5"
        d="M0 32c6.53-2.363 11.2-8.652 11.2-16.04A17.042 17.042 0 0 0 .213 0"
        transform="matrix(-1 0 0 1 11.7 1)"
      />
      <path fill="#F6D093" d="m15.5 32.743 2.04-1.143 1.76 1.143-1.76.857z" />
      <path
        fill="url(#risk-aspiration-tcm-c)"
        fill-rule="nonzero"
        d="M4.868 11.5a.657.657 0 0 1 .632.666V16.5H4.07s.597-3.676-.258-3.373c0 0-2.096.337-2.258-.237a1.895 1.895 0 0 1 .032-1.01.71.71 0 0 0-.016-.38ZM7.007.505s3.94-.279 5.227 3.444c0 0 1.006 2.167-.896 5.035 0 0-1.82 2.02-1.367 4.077 0 0 .8 2.944.732 3.439H7.24v-4.567c0-1.068-.852-1.935-1.902-1.935h-3.94a.523.523 0 0 1 .07-.168s.454-.745-.14-.852c0 0-1.324-.106-.626-.816 0 0 1.463-1.988 1.288-2.375 0 0-.417-.212.07-.957 0 0 .206-4.184 4.946-4.325Z"
        transform="translate(11 8.5)"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'RiskAspirationTcm',
  props: ['color'],
})
</script>

<template>
  <svg viewBox="0 0 35 34">
    <g fill="none" fill-rule="evenodd">
      <path
        fill="url(#risk-conduit-tcm-a)"
        stroke="#473024"
        stroke-width=".5"
        d="M19.277.861c-.371.247-1.092.726-2.426 1.447A180.134 180.134 0 0 1 14.447.905 15.341 15.341 0 0 0 5.3 6.09a15.225 15.225 0 0 0-3.651 9.912c0 3.824 1.405 7.32 3.729 10.003a15.338 15.338 0 0 0 9.302 5.133 22.22 22.22 0 0 1 2.44-1.297c1.053.582 1.859 1.003 2.416 1.263a15.34 15.34 0 0 0 9.161-5.189 15.225 15.225 0 0 0 3.652-9.913c0-3.832-1.412-7.335-3.744-10.02a15.337 15.337 0 0 0-9.33-5.122Z"
        transform="translate(.5 1)"
      />
      <path
        stroke="url(#risk-conduit-tcm-b)"
        stroke-width=".5"
        d="M22.8 32C29.33 29.637 34 23.348 34 15.96A17.042 17.042 0 0 0 23.013 0"
        transform="translate(.5 1)"
      />
      <path
        stroke="url(#risk-conduit-tcm-b)"
        stroke-width=".5"
        d="M0 32c6.53-2.363 11.2-8.652 11.2-16.04A17.042 17.042 0 0 0 .213 0"
        transform="matrix(-1 0 0 1 11.7 1)"
      />
      <path fill="#F6D093" d="m15.5 32.743 2.04-1.143 1.76 1.143-1.76.857z" />
      <path
        fill="url(#risk-conduit-tcm-c)"
        fill-rule="nonzero"
        d="M16.437 19.062v4.282a1.594 1.594 0 0 1-3.187 0v-4.282h3.187Zm4.75 0v4.282a1.594 1.594 0 0 1-3.187 0v-4.282h3.188Zm-4.75-4.25v3.25H13.25v-3.25h3.187Zm4.75 0v3.25H18v-3.25h3.188ZM14.845 9c.88 0 1.594.714 1.594 1.594l-.001 3.218H13.25v-1.625h-2.656a1.594 1.594 0 0 1 0-3.187h4.25Zm9 0a1.594 1.594 0 0 1 0 3.188l-2.657-.001v1.625H18v-3.218C18 9.714 18.714 9 19.594 9Z"
        transform="translate(.5 1)"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'RiskConduitTcm',
  props: ['color'],
})
</script>

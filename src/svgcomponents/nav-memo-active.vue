<template>
  <svg viewBox="0 0 24 28">
    <defs>
      <linearGradient x1="77.145%" x2="26.192%" y1="0%" y2="81.418%">
        <stop offset="0%" stop-color="#218AFF" />
        <stop offset="100%" stop-color="#6C3FFE" />
      </linearGradient>
    </defs>
    <path
      fill-rule="nonzero"
      d="M24 .876C24 .392 23.562 0 23.022 0h-5.457v10.27c0 .137-.167.221-.297.15L15.28 8.809a.215.215 0 0 0-.209.003l-1.708 1.592c-.13.076-.303-.007-.303-.147V0H.978C.438 0 0 .392 0 .876v25.248c0 .484.438.876.978.876h22.044c.54 0 .978-.392.978-.876V.875Z"
      transform="translate(0 .333)"
      :fill="color || 'currentColor'"
    />
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'NavMemoActive',
  props: ['color'],
})
</script>

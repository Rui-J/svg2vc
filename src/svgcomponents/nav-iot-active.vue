<template>
  <svg viewBox="0 0 26 30">
    <defs>
      <linearGradient x1="77.534%" x2="25.851%" y1="0%" y2="81.418%">
        <stop offset="0%" stop-color="#218AFF" />
        <stop offset="100%" stop-color="#6C3FFE" />
      </linearGradient>
    </defs>
    <path
      fill-rule="nonzero"
      d="m14.4.234 10.369 3.302a1.597 1.597 0 0 1 1.112 1.521v13.874c-1.379 2.125-3.239 4.09-5.58 5.896-2.341 1.805-4.793 3.165-7.355 4.08-3.663-1.593-6.253-2.974-7.772-4.146-1.519-1.171-3.24-3.115-5.163-5.83V5.057c0-.695.45-1.31 1.112-1.522L11.493.234a4.79 4.79 0 0 1 2.907 0Zm-1.614 6.401c-.573 0-1.038.465-1.038 1.038v3.993H7.756c-.559 0-1.017.442-1.037 1l-.001.038c0 .573.465 1.038 1.038 1.038h3.992v3.992c0 .56.443 1.018 1.001 1.038h.037c.574 0 1.038-.464 1.038-1.038v-3.992h3.993c.559 0 1.017-.442 1.037-1v-.038c0-.573-.464-1.038-1.037-1.038h-3.993V7.673c0-.558-.442-1.017-1-1.037h-.038Z"
      transform="translate(0 .333)"
      :fill="color || 'currentColor'"
    />
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'NavIotActive',
  props: ['color'],
})
</script>

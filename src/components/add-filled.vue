<template>
  <svg viewBox="0 0 40 40">
    <g fill="none" fill-rule="evenodd">
      <circle cx="20" cy="20" r="20" :fill="color || 'currentColor'" />
      <path
        fill-rule="nonzero"
        d="M20.127 8.441a2 2 0 0 1 1.985 2.015l-.056 7.569 7.177-.053a2 2 0 0 1 2.007 1.813l.008.172a2 2 0 0 1-1.985 2.015l-7.237.053-.054 7.238a2 2 0 0 1-1.842 1.98l-.173.005a2 2 0 0 1-1.985-2.015l.054-7.177-7.57.056A2 2 0 0 1 8.45 20.3l-.009-.173a2 2 0 0 1 1.985-2.015l7.63-.057.056-7.629a2 2 0 0 1 1.843-1.979Z"
        fill="#fff"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'AddFilled',
  props: ['color'],
})
</script>

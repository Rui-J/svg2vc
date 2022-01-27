<template>
  <svg viewBox="0 0 27 28">
    <defs>
      <linearGradient x1="84.348%" x2="19.875%" y1="0%" y2="81.418%">
        <stop offset="0%" stop-color="#218AFF" />
        <stop offset="100%" stop-color="#6C3FFE" />
      </linearGradient>
    </defs>
    <path
      fill-rule="nonzero"
      d="M4 0h15a4 4 0 0 1 4 4v14.792a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4Zm3.328 5.95h1.688a.975.975 0 0 0 0-1.95H5a1 1 0 0 0-1 1v4.015a.975.975 0 0 0 1.95 0V7.327l10.047 10.048h-1.689a.975.975 0 0 0 0 1.949h4.015a1 1 0 0 0 1-1v-4.016a.975.975 0 0 0-1.949 0v1.687L7.328 5.95Zm.813 21.048a.975.975 0 0 1 0-1.95h14.63a2.277 2.277 0 0 0 2.274-2.274V8.036a.975.975 0 0 1 1.95 0v14.738a4.229 4.229 0 0 1-4.224 4.224H8.141Z"
      transform="translate(0 .333)"
      :fill="color || 'currentColor'"
    />
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'NavShiftActive',
  props: ['color'],
})
</script>

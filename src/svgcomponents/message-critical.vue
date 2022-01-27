<template>
  <svg viewBox="0 0 14 19">
    <defs>
      <linearGradient x1="50%" x2="50%" y1="2.061%" y2="99.181%">
        <stop offset="0%" stop-color="#F87F41" />
        <stop offset="100%" stop-color="#D72D2D" />
      </linearGradient>
    </defs>
    <path
      fill-rule="evenodd"
      d="M1487 219a1 1 0 0 1 0 2h-12a1 1 0 0 1 0-2h12Zm-6-12a5.5 5.5 0 0 1 5.5 5.5v4.5a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1v-4.5a5.5 5.5 0 0 1 5.5-5.5Zm.419 1.965c-.234.002-.421.18-.419.397.003.217.194.39.428.388 1.773-.017 2.608.877 2.608 2.857 0 .217.19.393.423.393.234 0 .423-.176.423-.393 0-2.393-1.188-3.665-3.463-3.642Zm-7.178-4.724a.823.823 0 0 1 1.163 0l1.355 1.355a.823.823 0 1 1-1.163 1.163l-1.355-1.355a.823.823 0 0 1 0-1.163Zm13.518 0a.823.823 0 0 1 0 1.163l-1.355 1.355a.823.823 0 1 1-1.163-1.163l1.355-1.355a.823.823 0 0 1 1.163 0Zm-6.638-1.9c.455 0 .823.368.823.822v1.916a.823.823 0 0 1-1.645 0v-1.916c0-.454.368-.822.822-.822Z"
      transform="translate(-1474 -202)"
      :fill="color || 'currentColor'"
    />
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'MessageCritical',
  props: ['color'],
})
</script>

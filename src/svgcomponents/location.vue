<template>
  <svg viewBox="0 0 22 27">
    <defs>
      <linearGradient x1="50%" x2="50%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#5286F7" />
        <stop offset="100%" stop-color="#5150E0" />
      </linearGradient>
    </defs>
    <path
      fill-rule="evenodd"
      d="M11 0C4.925 0 0 5.005 0 11.179c0 3.093 1.236 5.893 3.234 7.917l-.02.022L10.968 27l7.416-7.536c2.22-2.046 3.615-5 3.615-8.285C22 5.005 17.075 0 11 0Zm-.03 15.436c-2.297 0-4.159-1.892-4.159-4.226s1.862-4.226 4.158-4.226c2.297 0 4.158 1.892 4.158 4.226s-1.861 4.226-4.158 4.226Z"
      :fill="color || 'currentColor'"
    />
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'Location',
  props: ['color'],
})
</script>

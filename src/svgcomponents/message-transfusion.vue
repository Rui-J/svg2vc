<template>
  <svg viewBox="0 0 12 17">
    <defs>
      <linearGradient x1="50%" x2="50%" y1="2.061%" y2="99.181%">
        <stop offset="0%" stop-color="#F87F41" />
        <stop offset="100%" stop-color="#D72D2D" />
      </linearGradient>
      <linearGradient x1="50%" x2="50%" y1="2.061%" y2="99.181%">
        <stop offset="0%" stop-color="#F87F41" />
        <stop offset="100%" stop-color="#D72D2D" />
      </linearGradient>
    </defs>
    <g fill="none" fill-rule="evenodd">
      <path
        d="M6 .421c4 4.844 6 8.37 6 10.579a6 6 0 1 1-12 0C0 8.79 2 5.265 6 .421Zm0 10.785c-1.92-1.035-4-2.096-4 0S3.791 15 6 15s4-1.698 4-3.794-2.07 1.039-4 0Z"
        :fill="color || 'currentColor'"
      />
      <path
        d="M0 10.595C0 9.477.54 8.04 1.506 6.323c.384-.683.83-1.4 1.326-2.137A48.649 48.649 0 0 1 5.54.55l.064-.078L5.999 0l.397.472.064.078.177.216a49.221 49.221 0 0 1 2.531 3.42c.496.738.942 1.454 1.326 2.137C11.46 8.04 12 9.477 12 10.595 12 14.129 9.317 17 6 17s-6-2.87-6-6.405m5.554-8.346a46.904 46.904 0 0 0-1.86 2.568c-.48.714-.911 1.405-1.28 2.062-.878 1.56-1.362 2.846-1.362 3.716 0 2.935 2.219 5.307 4.947 5.307 2.73 0 4.949-2.372 4.949-5.307 0-.87-.484-2.157-1.361-3.716-.37-.657-.8-1.348-1.28-2.062A48.03 48.03 0 0 0 5.999 1.68c-.138.175-.287.364-.445.567"
        :fill="color || 'currentColor'"
      />
    </g>
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'MessageTransfusion',
  props: ['color'],
})
</script>

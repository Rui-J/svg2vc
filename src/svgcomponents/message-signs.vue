<template>
  <svg viewBox="0 0 16 16">
    <path
      :fill="color || 'currentColor'"
      fill="none"
      fill-rule="evenodd"
      d="M8.441.14a1 1 0 0 1 .44.44l6.87 13.534a1 1 0 0 1-.891 1.452H1.118a1 1 0 0 1-.892-1.452L7.097.579A1 1 0 0 1 8.441.14Zm-.56 11.901a.881.881 0 1 0 0 1.763.881.881 0 0 0 0-1.763Zm0-8.393A.881.881 0 0 0 7 4.53v5.749l.007.11a.881.881 0 0 0 1.755-.11v-5.75l-.006-.11a.881.881 0 0 0-.875-.77Z"
    />
  </svg>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'MessageSigns',
  props: ['color'],
})
</script>
